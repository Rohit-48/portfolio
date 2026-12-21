/**
 * The chat stays hidden until AI Gateway is ready. Turn it on by setting
 * CHAT_ENABLED=true in the Vercel project's environment variables and
 * redeploying.
 */
export function chatEnabled() {
  return process.env.CHAT_ENABLED === 'true'
}
