import { skillshowcase } from '@/data/skills'
import { cn } from '@/lib/utils'

const iconId = (label: string) =>
  `skill-${label.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`

/**
 * Each skill logo is drawn once here as an SVG <symbol> and reused with
 * <use> (ticker + sticker sheet), instead of inlining every path twice.
 */
export function SkillSprite() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="0"
      height="0"
      className="pointer-events-none absolute overflow-hidden"
    >
      <defs>
        {skillshowcase.map(({ icon: Icon, label }) => (
          <symbol key={label} id={iconId(label)}>
            <Icon size="100%" />
          </symbol>
        ))}
      </defs>
    </svg>
  )
}

export function SkillIcon({
  label,
  className,
}: {
  label: string
  className?: string
}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', className)}
    >
      <use href={`#${iconId(label)}`} />
    </svg>
  )
}
