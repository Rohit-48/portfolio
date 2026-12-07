'use client'

import { useSyncExternalStore } from 'react'
import { Volume2, VolumeX } from 'lucide-react'
import { isSoundEnabled, setSoundEnabled, subscribeSound } from '@/lib/sound'
import { cn } from '@/lib/utils'

/** Speaker button in the navbar: turns the UI sound effects on and off. */
export function SoundToggle({ className }: { className?: string }) {
  const on = useSyncExternalStore(subscribeSound, isSoundEnabled, () => true)

  return (
    <button
      type="button"
      data-sound="none"
      onClick={() => setSoundEnabled(!on)}
      aria-pressed={on}
      aria-label={on ? 'Turn sound effects off' : 'Turn sound effects on'}
      title={on ? 'Sound: on' : 'Sound: off'}
      className={cn(
        'border-ink shadow-hard-sm grid h-10 w-10 shrink-0 place-items-center rounded-lg border-[3px] transition-transform duration-200 hover:-rotate-6 active:translate-x-0.5 active:translate-y-0.5 active:shadow-none md:h-9 md:w-9 md:border-2',
        on ? 'bg-cyan' : 'bg-paper text-ink/50',
        className,
      )}
    >
      {on ? <Volume2 size={17} /> : <VolumeX size={17} />}
    </button>
  )
}
