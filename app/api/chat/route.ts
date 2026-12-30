import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  isStepCount,
  streamText,
  toUIMessageStream,
  type UIMessage,
} from 'ai'
import { systemPrompt } from '@/lib/chat/context'
import { chatTools } from '@/lib/chat/tools'
import { clientKey, createRateLimiter } from '@/lib/chat/rate-limit'
import { chatEnabled } from '@/lib/chat/enabled'

export const maxDuration = 30

/** Cheap, fast model through Vercel AI Gateway. Swap here to change models. */
const MODEL = process.env.CHAT_MODEL ?? 'anthropic/claude-haiku-5.5'

const MAX_MESSAGES = 16
const MAX_CHARS = 500

// 12 messages per visitor per 10 minutes
const limiter = createRateLimiter({ limit: 12, windowMs: 10 * 60 * 1000 })

function textOf(m: UIMessage) {
  return m.parts.map((p) => (p.type === 'text' ? p.text : '')).join('')
}

function json(status: number, error: string, headers?: HeadersInit) {
  return Response.json({ error }, { status, headers })
}

export async function POST(req: Request) {
  if (!chatEnabled()) return json(503, 'Chat is switched off right now.')

  const rl = limiter(clientKey(req.headers))
  if (!rl.ok) {
    return json(429, 'Slow down a bit, try again in a few minutes.', {
      'Retry-After': String(Math.ceil(rl.resetMs / 1000)),
    })
  }

  let messages: UIMessage[]
  try {
    const body = await req.json()
    messages = body?.messages
  } catch {
    return json(400, 'Bad request.')
  }
  if (!Array.isArray(messages) || messages.length === 0) {
    return json(400, 'No messages.')
  }

  // keep only the recent conversation and refuse oversized input
  messages = messages.slice(-MAX_MESSAGES)
  const last = messages[messages.length - 1]
  if (last?.role !== 'user' || textOf(last).length > MAX_CHARS) {
    return json(400, `Keep questions under ${MAX_CHARS} characters.`)
  }

  const result = streamText({
    model: MODEL,
    system: await systemPrompt(),
    messages: await convertToModelMessages(messages),
    tools: chatTools,
    stopWhen: isStepCount(4),
    maxOutputTokens: 500,
    temperature: 0.4,
    onError: ({ error }) => {
      const e = error as {
        name?: string
        message?: string
        statusCode?: number
      }
      console.error(
        'chat: model error',
        e?.name,
        e?.statusCode ?? '',
        e?.message,
      )
    },
  })

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  })
}
