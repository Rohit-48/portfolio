'use client'

import { useEffect } from 'react'
import { playSound, unlockAudio, type SoundName } from '@/lib/sound'

const INTERACTIVE =
  'a[href], button:not(:disabled), [role="button"], summary, [data-sound], [data-sound-hover]'
const CLICKABLE = 'a[href], button, [role="button"], summary, [data-sound]'

const asSound = (value: string | undefined, fallback: SoundName) =>
  value === 'none' ? null : ((value as SoundName | undefined) ?? fallback)

/**
 * One set of document listeners gives every link and button a hover tick
 * and a click pop. Elements can pick another sound with
 * `data-sound="open"` (click) or `data-sound-hover="boing"`, or opt out
 * with the value "none".
 */
export function SoundEffects() {
  useEffect(() => {
    let hovered: Element | null = null

    const onGesture = () => unlockAudio()

    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const el = (e.target as Element | null)?.closest?.(INTERACTIVE) ?? null
      if (el === hovered) return
      hovered = el
      if (!(el instanceof HTMLElement)) return
      const sound = asSound(el.dataset.soundHover, 'hover')
      if (sound) playSound(sound)
    }

    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.(INTERACTIVE)
      // stickers and cards that only have a hover sound stay silent on click
      if (!(el instanceof HTMLElement) || !el.matches(CLICKABLE)) return
      const sound = asSound(el.dataset.sound, 'click')
      if (sound) playSound(sound)
    }

    document.addEventListener('pointerdown', onGesture, true)
    document.addEventListener('keydown', onGesture, true)
    document.addEventListener('pointerover', onOver)
    document.addEventListener('click', onClick, true)
    return () => {
      document.removeEventListener('pointerdown', onGesture, true)
      document.removeEventListener('keydown', onGesture, true)
      document.removeEventListener('pointerover', onOver)
      document.removeEventListener('click', onClick, true)
    }
  }, [])

  return null
}
