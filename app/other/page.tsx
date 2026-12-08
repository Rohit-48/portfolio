import type { Metadata } from 'next'
import Image from 'next/image'
import { RetroWindow } from '../components/retro/RetroWindow'
import { RetroButton } from '../components/retro/Button'
import { SectionHeader } from '../components/retro/SectionHeader'
import { Sticker } from '../components/retro/Sticker'
import { STREAM } from '@/data/stream'
import { getLatestVideos } from '@/lib/youtube'
import { cn } from '@/lib/utils'

export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Other',
  description:
    'Off the clock: Rohit streams as rohitbruddha on Twitch, posts Valorant clips on YouTube and mains Cypher.',
  alternates: { canonical: '/other' },
}

const GAME_TONES = ['bg-pink', 'bg-cyan', 'bg-sun', 'bg-lime']
const CARD_TILTS = ['-rotate-1', 'rotate-1', '-rotate-[0.5deg]', 'rotate-[0.5deg]']

function formatDate(iso: string) {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export default async function Other() {
  const videos = await getLatestVideos(STREAM.youtube.channelId, 6)

  return (
    <div className="mx-auto w-full max-w-5xl pb-12">
      <SectionHeader
        as="h1"
        index="GG"
        title="Other"
        subtitle="Off the clock: chill streams, Valorant clips and low cortisol gaming."
        accent="bg-lime"
      />

      {/* player card */}
      <RetroWindow
        title="player_card.exe"
        bar="bg-pink"
        bodyClassName="p-5 md:p-7"
      >
        <div className="flex flex-col gap-6 md:flex-row md:items-center">
          <div className="relative shrink-0 self-start">
            <Image
              src={STREAM.avatar}
              alt="rohitbruddha's avatar: an anime boy in a bucket hat by the sea"
              width={136}
              height={136}
              className="border-ink shadow-hard rounded-full border-[3px]"
            />
            <span
              aria-hidden="true"
              className="border-ink bg-sun font-pixel absolute -right-2 -bottom-1 rotate-6 rounded-md border-2 px-1.5 py-0.5 text-[10px]"
            >
              LV.99
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-ink/50 font-mono text-xs font-bold tracking-[0.3em] uppercase">
              ✦ also known as
            </p>
            <h2 className="font-display mt-1 text-4xl font-extrabold tracking-tight md:text-5xl">
              {STREAM.handle}
            </h2>
            <p className="text-ink/75 mt-3 max-w-xl text-sm leading-relaxed md:text-base">
              {STREAM.bio}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <RetroButton href={STREAM.twitch.url} tone="bg-lilac">
                twitch ↗
              </RetroButton>
              <RetroButton href={STREAM.youtube.url} tone="bg-pink">
                youtube ↗
              </RetroButton>
              <RetroButton href={STREAM.valorant.trackerUrl} tone="bg-sun">
                tracker.gg ↗
              </RetroButton>
            </div>
          </div>
        </div>
      </RetroWindow>

      <div className="mt-8 grid gap-8 md:grid-cols-5">
        {/* twitch */}
        <RetroWindow
          title="twitch.tv/rohitbruddha"
          bar="bg-lilac"
          className="md:col-span-3"
          bodyClassName="p-4"
        >
          <a
            href={STREAM.twitch.url}
            target="_blank"
            rel="noopener noreferrer"
            data-sound-hover="pop"
            className="group border-ink relative block overflow-hidden rounded-lg border-[3px]"
          >
            <Image
              src={STREAM.twitch.art}
              alt="Twitch offline screen: a sunny greenhouse workbench with the text 'Thanks for joining, sit back and chill'"
              width={600}
              height={316}
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="border-ink bg-paper font-pixel absolute top-3 left-3 flex items-center gap-1.5 rounded-md border-2 px-2 py-0.5 text-[10px]">
              <span className="bg-hotpink h-2 w-2 animate-pulse rounded-full" />
              CHILL STREAMS
            </span>
          </a>
          <p className="text-ink/70 mt-3 text-sm">
            Late-night Valorant, story games played for the first time and good
            vibes only. Follow to get pinged when I go live.
          </p>
        </RetroWindow>

        {/* valorant */}
        <RetroWindow
          title="valorant.cfg"
          bar="bg-lime"
          className="md:col-span-2"
          bodyClassName="p-5 flex flex-col gap-4"
        >
          <div>
            <p className="text-ink/50 font-mono text-[11px] font-bold tracking-[0.25em] uppercase">
              riot id
            </p>
            <p className="font-pixel mt-1 text-lg break-words">
              {STREAM.valorant.riotId}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Sticker tone="bg-cyan">main · {STREAM.valorant.main}</Sticker>
            <Sticker tone="bg-pink">trips &amp; lurks</Sticker>
          </div>
          <div>
            <p className="text-ink/50 font-mono text-[11px] font-bold tracking-[0.25em] uppercase">
              also playing
            </p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {STREAM.games.map((game, i) => (
                <li key={game}>
                  <Sticker tone={GAME_TONES[i % GAME_TONES.length]}>
                    {game}
                  </Sticker>
                </li>
              ))}
            </ul>
          </div>
          <a
            href={STREAM.valorant.trackerUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink mt-auto font-mono text-sm font-bold underline decoration-2 underline-offset-4 hover:decoration-pink"
          >
            ranks &amp; stats on tracker.gg ↗
          </a>
        </RetroWindow>
      </div>

      {/* youtube */}
      <RetroWindow
        title={`latest_uploads · ${STREAM.youtube.handle}`}
        bar="bg-sun"
        className="mt-8"
        bodyClassName="p-5 md:p-6"
        actions={
          <a
            href={STREAM.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] font-bold uppercase hover:underline"
          >
            see all ↗
          </a>
        }
      >
        {videos.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((v, i) => (
              <li key={v.id}>
                <a
                  href={v.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-sound-hover="pop"
                  className={cn(
                    'group border-ink bg-paper shadow-hard-sm hover:shadow-hard block overflow-hidden rounded-lg border-[3px] transition-transform duration-200 hover:rotate-0',
                    CARD_TILTS[i % CARD_TILTS.length],
                  )}
                >
                  <div className="border-ink relative aspect-video overflow-hidden border-b-[3px]">
                    <Image
                      src={v.thumbnail}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="border-ink bg-hotpink absolute right-2 bottom-2 grid h-8 w-8 place-items-center rounded-full border-2 text-xs text-white opacity-0 transition-opacity group-hover:opacity-100"
                    >
                      ▶
                    </span>
                  </div>
                  <div className="p-3">
                    <h3 className="line-clamp-2 text-sm leading-snug font-bold">
                      {v.title}
                    </h3>
                    <p className="text-ink/55 mt-1 font-mono text-[11px]">
                      {formatDate(v.published)}
                      {v.views !== null && ` · ${v.views.toLocaleString('en-US')} views`}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-ink/70 text-sm">
            Couldn&apos;t load the latest uploads right now.{' '}
            <a
              href={STREAM.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline"
            >
              Watch them on YouTube ↗
            </a>
          </p>
        )}
      </RetroWindow>
    </div>
  )
}
