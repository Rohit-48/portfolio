'use client'

import { useSyncExternalStore } from 'react'
import { RetroWindow } from './retro/RetroWindow'
import { cn } from '@/lib/utils'

const MY_TIMEZONE = 'Asia/Kolkata'

const subscribeToClock = (callback: () => void) => {
  const interval = setInterval(callback, 1000)
  return () => clearInterval(interval)
}

const getClientClockSnapshot = () => Math.floor(Date.now() / 1000)
const getServerClockSnapshot = () => 0

const getTimeParts = (now: Date, timeZone?: string) => {
  const timeStr = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
    timeZone,
  })
  const [timePart, period] = timeStr.split(' ')
  const [hours, minutes, seconds] = timePart.split(':')
  return { hours, minutes, seconds, period }
}

const getTimezoneInfo = (now: Date) => {
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone
  const offsetMinutes = -now.getTimezoneOffset()
  const offsetHours = Math.floor(Math.abs(offsetMinutes) / 60)
  const offsetMins = Math.abs(offsetMinutes) % 60
  const sign = offsetMinutes >= 0 ? '+' : '-'
  const offset =
    offsetMins > 0
      ? `UTC${sign}${offsetHours}:${offsetMins.toString().padStart(2, '0')}`
      : `UTC${sign}${offsetHours}`
  return { timezone, offset }
}

/** A friendly label for the visitor's hour of the day. */
export function greetingFor(hour: number) {
  if (hour >= 5 && hour < 12) return { text: 'good morning', emoji: '☀️' }
  if (hour >= 12 && hour < 17) return { text: 'afternoon vibes', emoji: '🌤️' }
  if (hour >= 17 && hour < 21) return { text: 'golden hour', emoji: '🌇' }
  return { text: 'night owl mode', emoji: '🌙' }
}

const tileTones = ['bg-sun', 'bg-cyan', 'bg-lime', 'bg-lilac']
const tileTilts = ['-rotate-3', 'rotate-2', '-rotate-2', 'rotate-3']

/** One digit on its own sticker tile; re-keyed so it pops when it changes. */
function Digit({ value, index }: { value: string; index: number }) {
  return (
    <span
      className={cn(
        'border-ink shadow-hard-sm grid h-16 w-11 place-items-center overflow-hidden rounded-lg border-[3px] sm:h-20 sm:w-14',
        tileTones[index % tileTones.length],
        tileTilts[index % tileTilts.length],
      )}
    >
      <span
        key={value}
        className="digit-pop font-pixel text-4xl leading-none tabular-nums sm:text-5xl"
      >
        {value}
      </span>
    </span>
  )
}

export default function LocalTime() {
  const clockSnapshot = useSyncExternalStore(
    subscribeToClock,
    getClientClockSnapshot,
    getServerClockSnapshot,
  )
  const now = clockSnapshot === 0 ? null : new Date(clockSnapshot * 1000)
  const time = now
    ? getTimeParts(now)
    : { hours: '--', minutes: '--', seconds: '--', period: '--' }
  const tz = now ? getTimezoneInfo(now) : null
  const greeting = now ? greetingFor(now.getHours()) : null
  const mine = now ? getTimeParts(now, MY_TIMEZONE) : null
  const sameZone =
    tz != null &&
    (tz.timezone === MY_TIMEZONE || tz.timezone === 'Asia/Calcutta')
  const dayPct = now
    ? Math.round(
        ((now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds()) /
          86400) *
          100,
      )
    : 0

  const digits = [...time.hours, ...time.minutes]

  return (
    <RetroWindow
      title="clock.app"
      bar="bg-sun"
      className="group hover:shadow-hard-lg h-full transition-all duration-300 hover:rotate-1"
      bodyClassName="flex flex-col p-5 md:p-6"
    >
      <div className="flex items-center justify-between gap-3">
        <span className="border-ink bg-paper shadow-hard-sm inline-flex -rotate-2 items-center gap-1.5 rounded-full border-2 px-3 py-1 font-mono text-[11px] font-bold tracking-wide uppercase">
          <span aria-hidden="true">{greeting?.emoji ?? '⏰'}</span>
          {greeting?.text ?? 'your local time'}
        </span>
        <span className="border-ink bg-hotpink text-cream font-pixel shadow-hard-sm rotate-3 rounded-full border-2 px-2.5 py-0.5 text-[11px]">
          {time.period}
        </span>
      </div>

      {/* digit tiles */}
      <div
        className="bg-cream border-ink/30 mt-5 flex flex-1 items-center justify-center gap-1.5 rounded-xl border-2 border-dashed bg-[radial-gradient(rgb(20_20_20/0.12)_1px,transparent_1.5px)] bg-[length:10px_10px] px-3 py-5 sm:gap-2"
        aria-label={`${time.hours}:${time.minutes}:${time.seconds} ${time.period}`}
        role="timer"
      >
        <Digit value={digits[0]} index={0} />
        <Digit value={digits[1]} index={1} />
        <span
          aria-hidden="true"
          className="animate-blink font-pixel px-0.5 text-4xl sm:text-5xl"
        >
          :
        </span>
        <Digit value={digits[2]} index={2} />
        <Digit value={digits[3]} index={3} />
        <span className="border-ink bg-pink ml-1 grid h-9 w-9 shrink-0 place-items-center self-end overflow-hidden rounded-full border-[3px] sm:h-10 sm:w-10">
          <span
            key={time.seconds}
            className="digit-pop font-pixel text-sm tabular-nums"
          >
            {time.seconds}
          </span>
        </span>
      </div>

      {/* how much of today is gone */}
      <div className="mt-4">
        <div className="flex justify-between font-mono text-[10px] font-bold uppercase">
          <span className="text-ink/60">today</span>
          <span>{dayPct}% done</span>
        </div>
        <div className="border-ink bg-paper mt-1 h-3 overflow-hidden rounded-full border-2">
          <div
            className="h-full bg-[repeating-linear-gradient(-45deg,#ffd23f_0_6px,#ff8a3d_6px_12px)]"
            style={{ width: `${dayPct}%` }}
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] font-bold">
        <span className="border-ink bg-paper rounded-full border-2 px-2.5 py-0.5 uppercase">
          {tz ? tz.offset : 'local'}
        </span>
        {mine && (
          <span className="border-ink bg-mint rounded-full border-2 px-2.5 py-0.5">
            {sameZone
              ? 'same timezone as me 🤝'
              : `me in india: ${mine.hours}:${mine.minutes} ${mine.period}`}
          </span>
        )}
      </div>
    </RetroWindow>
  )
}
