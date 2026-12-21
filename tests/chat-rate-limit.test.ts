import { describe, expect, test } from 'bun:test'
import { clientKey, createRateLimiter } from '@/lib/chat/rate-limit'

describe('createRateLimiter', () => {
  test('allows up to the limit, then blocks until the window resets', () => {
    let t = 0
    const check = createRateLimiter({ limit: 3, windowMs: 1000, now: () => t })
    expect(check('a').ok).toBe(true)
    expect(check('a').ok).toBe(true)
    expect(check('a').remaining).toBe(0)
    const blocked = check('a')
    expect(blocked.ok).toBe(false)
    expect(blocked.resetMs).toBe(1000)
    t = 1000
    expect(check('a').ok).toBe(true)
  })

  test('tracks visitors separately', () => {
    const check = createRateLimiter({ limit: 1, windowMs: 1000, now: () => 0 })
    expect(check('a').ok).toBe(true)
    expect(check('a').ok).toBe(false)
    expect(check('b').ok).toBe(true)
  })
})

describe('clientKey', () => {
  test('prefers x-real-ip, then first x-forwarded-for hop', () => {
    expect(clientKey(new Headers({ 'x-real-ip': '1.1.1.1' }))).toBe('1.1.1.1')
    expect(
      clientKey(new Headers({ 'x-forwarded-for': '2.2.2.2, 3.3.3.3' })),
    ).toBe('2.2.2.2')
    expect(clientKey(new Headers())).toBe('anon')
  })
})
