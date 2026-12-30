'use client'

import { useChat } from '@ai-sdk/react'
import type { UIMessage } from 'ai'
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { gsap, useGSAP, MOTION_OK } from '@/lib/gsap'
import { cn } from '@/lib/utils'

const SUGGESTIONS = [
  'What has he built with Three.js?',
  'What is he listening to?',
  'Can I see his resume?',
  'How do I contact him?',
]

const TOOL_LABELS: Record<string, string> = {
  'tool-findProjects': 'digging through projects',
  'tool-nowPlaying': 'peeking at spotify',
  'tool-getResume': 'fetching the resume',
}

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)|(https?:\/\/[^\s)]+)|\*\*([^*]+)\*\*/g

/** Only site-relative, https and mailto links are rendered as anchors. */
function safeHref(url: string) {
  return /^(\/(?!\/)|https:\/\/|mailto:)/.test(url) ? url : null
}

/** Tiny renderer for the bits of Markdown the bot is told to use. */
function RichText({ text }: { text: string }) {
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(LINK)) {
    const i = m.index ?? 0
    if (i > last) out.push(text.slice(last, i))
    if (m[4]) {
      out.push(<strong key={i}>{m[4]}</strong>)
    } else {
      const label = m[1] ?? m[3]
      const href = safeHref(m[2] ?? m[3])
      out.push(
        href ? (
          <a
            key={i}
            href={href}
            target={href.startsWith('/') ? undefined : '_blank'}
            rel={href.startsWith('/') ? undefined : 'noopener noreferrer'}
            className="decoration-pink font-bold underline decoration-2 underline-offset-2"
          >
            {label}
          </a>
        ) : (
          label
        ),
      )
    }
    last = i + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

function MessageBody({ message }: { message: UIMessage }) {
  return (
    <>
      {message.parts.map((part, i) => {
        if (part.type === 'text')
          return (
            <span key={i} className="whitespace-pre-wrap">
              <RichText text={part.text} />
            </span>
          )
        const label = TOOL_LABELS[part.type]
        if (label && 'state' in part && part.state !== 'output-available')
          return (
            <span
              key={i}
              className="border-ink bg-sun font-pixel mb-1 inline-block rounded border-2 px-1.5 py-0.5 text-[9px] uppercase"
            >
              {label}…
            </span>
          )
        return <Fragment key={i} />
      })}
    </>
  )
}

export function AskRohit() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const panel = useRef<HTMLDivElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const launcher = useRef<HTMLButtonElement>(null)
  const { messages, sendMessage, status, error, stop, clearError } = useChat()

  const busy = status === 'submitted' || status === 'streaming'

  useGSAP(
    () => {
      if (!open || !panel.current) return
      if (!window.matchMedia(MOTION_OK).matches) return
      gsap.fromTo(
        panel.current,
        {
          scale: 0.6,
          autoAlpha: 0,
          rotation: -4,
          transformOrigin: '100% 100%',
        },
        {
          scale: 1,
          autoAlpha: 1,
          rotation: 0,
          duration: 0.45,
          ease: 'back.out(1.7)',
        },
      )
    },
    { dependencies: [open] },
  )

  // pop each new message in and keep the list scrolled to the bottom
  useEffect(() => {
    const el = list.current
    if (!el) return
    el.scrollTop = el.scrollHeight
    const bubbles = el.querySelectorAll('[data-bubble]')
    const lastBubble = bubbles[bubbles.length - 1]
    if (lastBubble && window.matchMedia(MOTION_OK).matches)
      gsap.fromTo(
        lastBubble,
        { y: 8, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.3 },
      )
  }, [messages.length])

  useEffect(() => {
    if (list.current) list.current.scrollTop = list.current.scrollHeight
  }, [messages])

  useEffect(() => {
    if (open) field.current?.focus()
  }, [open])

  const close = () => {
    setOpen(false)
    launcher.current?.focus()
  }

  const send = (text: string) => {
    const q = text.trim()
    if (!q || busy) return
    if (error) clearError()
    sendMessage({ text: q.slice(0, 500) })
    setInput('')
  }

  return (
    <div className="fixed right-3 bottom-3 z-[60] flex flex-col items-end gap-3 sm:right-5 sm:bottom-5">
      {open && (
        <div
          ref={panel}
          role="dialog"
          aria-label="Ask Rohit chat"
          onKeyDown={(e) => e.key === 'Escape' && close()}
          className="border-ink bg-paper shadow-hard-lg flex h-[min(520px,75vh)] w-[min(380px,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-xl border-[3px]"
        >
          <div className="border-ink bg-lime flex items-center justify-between gap-3 border-b-[3px] px-3 py-1.5">
            <span className="font-pixel flex items-center gap-2 text-[11px] uppercase">
              <span className="border-ink bg-paper h-3 w-3 rounded-[2px] border-2" />
              ask_rohit.exe
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close chat"
              className="border-ink bg-paper hover:bg-hotpink grid h-5 w-5 place-items-center rounded-[3px] border-2 text-[10px] leading-none font-bold hover:text-white"
            >
              ✕
            </button>
          </div>

          <div
            ref={list}
            aria-live="polite"
            className="flex flex-1 flex-col gap-3 overflow-y-auto p-3 text-sm"
          >
            <div className="border-ink bg-cyan/40 max-w-[85%] self-start rounded-lg rounded-bl-none border-2 px-3 py-2">
              hey! I&apos;m a tiny bot that knows Rohit&apos;s portfolio. ask me
              about his projects, stack, music or how to reach him ✦
            </div>

            {messages.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    data-sound-hover="pop"
                    className="border-ink bg-paper hover:bg-sun rounded-full border-2 px-2.5 py-1 text-left text-xs font-bold transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <div
                key={m.id}
                data-bubble
                className={cn(
                  'border-ink max-w-[85%] rounded-lg border-2 px-3 py-2 leading-relaxed',
                  m.role === 'user'
                    ? 'bg-pink self-end rounded-br-none'
                    : 'bg-cyan/40 self-start rounded-bl-none',
                )}
              >
                <MessageBody message={m} />
              </div>
            ))}

            {status === 'submitted' && (
              <div className="font-pixel self-start text-[10px] uppercase opacity-60">
                <span className="animate-pulse">thinking…</span>
              </div>
            )}

            {error && (
              <div className="border-ink bg-orange/40 self-start rounded-lg border-2 px-3 py-2 text-xs">
                The bot tripped (it may be busy or you hit the limit). Try again
                in a bit, or use the{' '}
                <a href="/contact" className="font-bold underline">
                  contact page
                </a>
                .
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="border-ink flex gap-2 border-t-[3px] p-2"
          >
            <input
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="ask about rohit…"
              aria-label="Your question"
              className="border-ink bg-paper focus:bg-sun/20 min-w-0 flex-1 rounded-md border-2 px-2.5 py-1.5 text-sm outline-none"
            />
            {busy ? (
              <button
                type="button"
                onClick={() => stop()}
                className="border-ink bg-paper font-pixel rounded-md border-2 px-2.5 text-[10px] uppercase"
              >
                stop
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                className="border-ink bg-hotpink font-pixel rounded-md border-2 px-2.5 text-[10px] text-white uppercase disabled:opacity-40"
              >
                send
              </button>
            )}
          </form>
          <p className="text-ink/45 px-3 pb-2 font-mono text-[9px]">
            AI answers can be wrong · powered by the Vercel AI SDK
          </p>
        </div>
      )}

      <button
        ref={launcher}
        type="button"
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-label={open ? 'Close Ask Rohit chat' : 'Open Ask Rohit chat'}
        data-sound-hover="boing"
        className="border-ink bg-lime shadow-hard font-pixel flex items-center gap-2 rounded-full border-[3px] px-4 py-2 text-[11px] uppercase transition-transform hover:-rotate-3 active:translate-y-0.5"
      >
        <span aria-hidden="true">{open ? '✕' : '✦'}</span>
        {open ? 'close' : 'ask rohit'}
      </button>
    </div>
  )
}
