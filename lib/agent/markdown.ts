import { projects } from '@/data/project'
import { skillshowcase } from '@/data/skills'
import { STREAM } from '@/data/stream'
import { sortProjects } from '@/lib/projects'
import { getAllPosts, getPostBySlug } from '@/lib/posts'
import { getLatestVideos } from '@/lib/youtube'
import { SITE, absoluteUrl } from '@/lib/site'
import { homeReadme } from '@/lib/content/home'
import {
  aboutPage,
  contactPage,
  privacyPage,
  type TrustPage,
} from '@/lib/content/pages'
import type { Project } from '@/types/project'

export type MarkdownResult = { status: 200 | 404; body: string }

const link = (label: string, href: string) =>
  `[${label}](${href.startsWith('/') ? absoluteUrl(href) : href})`

function projectBlock(p: Project, level = 3) {
  const h = '#'.repeat(level)
  const links = [
    link('Source', p.githubUrl),
    p.liveUrl ? link('Live site', p.liveUrl) : null,
  ]
    .filter(Boolean)
    .join(' · ')
  return [
    `${h} ${p.title}`,
    '',
    p.description,
    '',
    `- Status: ${p.status === 'live' ? 'Live' : 'Work in progress'} (${p.year})`,
    `- Stack: ${p.stack.join(', ')}`,
    `- Links: ${links}`,
  ].join('\n')
}

function siteNav() {
  return [
    '## Pages',
    '',
    `- ${link('Home', '/')}`,
    `- ${link('Projects', '/projects')}`,
    `- ${link('Blog', '/blogs')}`,
    `- ${link('Other', '/other')}`,
    `- ${link('About', '/about')}`,
    `- ${link('Contact', '/contact')}`,
    `- ${link('Privacy', '/privacy')}`,
    `- ${link('llms.txt', '/llms.txt')}`,
  ].join('\n')
}

export async function homeMarkdown() {
  const posts = await getAllPosts()
  const top = sortProjects(projects).slice(0, 6)
  return [
    `# ${SITE.person} — ${SITE.jobTitle}`,
    '',
    `> ${SITE.description}`,
    '',
    ...homeReadme.paragraphs.flatMap((p) => [p, '']),
    ...homeReadme.facts.map((f) => `- ${f.label}: ${f.value}`),
    '',
    '## Featured projects',
    '',
    top.map((p) => projectBlock(p)).join('\n\n'),
    '',
    `All projects: ${link('/projects', '/projects')}`,
    '',
    '## Skills',
    '',
    skillshowcase.map((s) => s.label).join(', '),
    '',
    '## Writing',
    '',
    ...posts.map(
      (p) => `- ${link(p.title, `/blogs/${p.slug}`)} (${p.date}): ${p.excerpt}`,
    ),
    '',
    '## Contact',
    '',
    `- Email: ${link(SITE.email, `mailto:${SITE.email}`)}`,
    `- Book a call: ${link(SITE.bookingUrl, SITE.bookingUrl)}`,
    '',
    siteNav(),
    '',
  ].join('\n')
}

export function projectsMarkdown() {
  const list = sortProjects(projects)
  return [
    '# Projects',
    '',
    `${list.length} things ${SITE.person} has built, shipped or is still building.`,
    '',
    list.map((p) => projectBlock(p, 2)).join('\n\n'),
    '',
    siteNav(),
    '',
  ].join('\n')
}

export async function blogsMarkdown() {
  const posts = await getAllPosts()
  return [
    '# Blog',
    '',
    "Notes from things I'm building, breaking, and learning.",
    '',
    ...posts.flatMap((p) => [
      `## ${link(p.title, `/blogs/${p.slug}`)}`,
      '',
      `${p.date} · ${p.tags.join(', ')}`,
      '',
      p.excerpt,
      '',
    ]),
    siteNav(),
    '',
  ].join('\n')
}

export async function postMarkdown(slug: string) {
  const post = await getPostBySlug(slug)
  if (!post) return null
  return [
    `# ${post.title}`,
    '',
    `- Author: ${SITE.person}`,
    `- Published: ${post.date}`,
    `- Tags: ${post.tags.join(', ')}`,
    `- URL: ${absoluteUrl(`/blogs/${post.slug}`)}`,
    '',
    post.excerpt ? `> ${post.excerpt}\n` : '',
    post.content.trim(),
    '',
    '---',
    '',
    `More posts: ${link('/blogs', '/blogs')}`,
    '',
  ].join('\n')
}

export async function otherMarkdown() {
  const videos = await getLatestVideos(STREAM.youtube.channelId, 6)
  return [
    '# Other',
    '',
    'Off the clock: chill streams, Valorant clips and low cortisol gaming.',
    '',
    `I go by **${STREAM.handle}** online.`,
    '',
    `> ${STREAM.bio}`,
    '',
    '## Where to find me',
    '',
    `- [Twitch](${STREAM.twitch.url}): chill streams`,
    `- [YouTube](${STREAM.youtube.url}): Valorant clips and gaming highlights`,
    `- [Valorant on tracker.gg](${STREAM.valorant.trackerUrl}): Riot ID ${STREAM.valorant.riotId}, ${STREAM.valorant.main} main`,
    '',
    `Also playing: ${STREAM.games.join(', ')}.`,
    '',
    ...(videos.length
      ? [
          '## Latest uploads',
          '',
          ...videos.map(
            (v) => `- [${v.title}](${v.url}) (${v.published.slice(0, 10)})`,
          ),
          '',
        ]
      : []),
    siteNav(),
    '',
  ].join('\n')
}

export function trustPageMarkdown(page: TrustPage) {
  const out = [`# ${page.title}`, '', page.intro, '']
  if (page.updated) out.push(`_Last updated: ${page.updated}_`, '')
  for (const s of page.sections) {
    out.push(`## ${s.heading}`, '')
    for (const p of s.paragraphs ?? []) out.push(p, '')
    if (s.links?.length) {
      for (const l of s.links)
        out.push(`- ${link(l.label, l.href)}${l.note ? `: ${l.note}` : ''}`)
      out.push('')
    }
  }
  out.push(siteNav(), '')
  return out.join('\n')
}

export function notFoundMarkdown(path: string) {
  return [
    '# 404 — Page not found',
    '',
    `There is no page at \`${path}\` on ${SITE.url}. It may have moved or never existed.`,
    '',
    `Start from the ${link('homepage', '/')}, the ${link('sitemap', '/sitemap.xml')}, or ${link('llms.txt', '/llms.txt')} for a guide to everything on this site.`,
    '',
    siteNav(),
    '',
  ].join('\n')
}

const trustBySlug: Record<string, TrustPage> = {
  about: aboutPage,
  contact: contactPage,
  privacy: privacyPage,
}

/** Markdown version of any page on the site, or a Markdown 404. */
export async function renderMarkdown(
  pathname: string,
): Promise<MarkdownResult> {
  const path = pathname.replace(/\/+$/, '') || '/'
  const parts = path.split('/').filter(Boolean)

  if (path === '/') return { status: 200, body: await homeMarkdown() }
  if (path === '/projects') return { status: 200, body: projectsMarkdown() }
  if (path === '/blogs') return { status: 200, body: await blogsMarkdown() }
  if (path === '/other') return { status: 200, body: await otherMarkdown() }
  if (parts.length === 1 && trustBySlug[parts[0]])
    return { status: 200, body: trustPageMarkdown(trustBySlug[parts[0]]) }
  if (parts.length === 2 && parts[0] === 'blogs' && /^[\w-]+$/.test(parts[1])) {
    const body = await postMarkdown(parts[1])
    if (body) return { status: 200, body }
  }
  return { status: 404, body: notFoundMarkdown(path) }
}
