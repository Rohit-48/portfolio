import { expect, test } from 'bun:test'
import {
  SOUNDS,
  createThrottle,
  isSoundEnabled,
  parsePreference,
  playSound,
} from '@/lib/sound'

test('sound is on by default and only "off" turns it off', () => {
  expect(parsePreference(null)).toBe(true)
  expect(parsePreference('on')).toBe(true)
  expect(parsePreference('garbage')).toBe(true)
  expect(parsePreference('off')).toBe(false)
})

test('throttle drops repeats of the same sound inside the window', () => {
  let now = 1000
  const allow = createThrottle(45, () => now)
  expect(allow('hover')).toBe(true)
  now += 10
  expect(allow('hover')).toBe(false)
  expect(allow('click')).toBe(true) // other sounds are independent
  now += 50
  expect(allow('hover')).toBe(true)
})

test('every sound is short and quiet', () => {
  for (const tones of Object.values(SOUNDS)) {
    expect(tones.length).toBeGreaterThan(0)
    for (const t of tones) {
      expect((t.at ?? 0) + t.duration).toBeLessThanOrEqual(0.25)
      expect(t.gain).toBeGreaterThan(0)
      expect(t.gain).toBeLessThanOrEqual(0.08)
      expect(t.from).toBeGreaterThan(0) // exponential ramps need > 0
      expect(t.to).toBeGreaterThan(0)
    }
  }
})

test('safe to call on the server (no window, no AudioContext)', () => {
  expect(() => playSound('click')).not.toThrow()
  expect(isSoundEnabled()).toBe(true)
})
