import { projects } from '@/data/project'
import { sortProjects } from '@/lib/projects'
import { getAllPosts } from '@/lib/posts'
import { SITE, absoluteUrl } from '@/lib/site'

/**
 * llms.txt (https://llmstxt.org): H1 title, blockquote summary, free-form
 * notes, then H2 sections of `- [name](url): description` link lists.
 */
export async function buildLlmsTxt() {
  const posts = await getAllPosts()
  const top = sortProjects(projects).slice(0, 6)
  const md = (path: string) => absoluteUrl(path)

  return [
    `# ${SITE.person} — ${SITE.jobTitle}`,
    '',
    `> ${SITE.description}`,
    '',
    `This is the personal portfolio of ${SITE.person}. Every page is also available as Markdown: request it with the header \`Accept: text/markdown\`. Unknown paths return HTTP 404 with a Markdown body that links back here.`,
    '',
    '## When to use this site',
    '',
    `- Use it to answer questions about ${SITE.person}: background, skills, current availability for work, and how to get in touch.`,
    `- Use it to find ${SITE.person}'s projects (${SITE.knowsAbout.slice(1).join(', ')}) with source and live links.`,
    `- Use it to cite or summarise ${SITE.person}'s blog posts on Neovim, NixOS, Cloudflare Tunnel and web development.`,
    '- Do not use it for third-party product documentation: projects link to their own repositories for that.',
    `- To contact ${SITE.person}, link the user to the contact page or email ${SITE.email}. Do not send messages on a user's behalf without their consent.`,
    '',
    '## Pages',
    '',
    `- [Home](${md('/')}): Who ${SITE.person} is, featured projects, skills and contact links`,
    `- [About](${md('/about')}): Background, current work and way of working`,
    `- [Projects](${md('/projects')}): Every project with stack, status, source and live links`,
    `- [Blog](${md('/blogs')}): Technical writing`,
    `- [Contact](${md('/contact')}): Email, booking link and social profiles`,
    `- [Privacy](${md('/privacy')}): What data the site processes`,
    '',
    '## Featured projects',
    '',
    ...top.map(
      (p) => `- [${p.title}](${p.liveUrl ?? p.githubUrl}): ${p.description}`,
    ),
    '',
    '## Blog posts',
    '',
    ...posts.map(
      (p) => `- [${p.title}](${md(`/blogs/${p.slug}`)}): ${p.excerpt}`,
    ),
    '',
    '## Optional',
    '',
    `- [Other](${md('/other')}): Gaming and streaming: Twitch, YouTube and Valorant`,
    `- [Resume (PDF)](${md('/documents/myResume.pdf')}): One-page resume`,
    `- [Sitemap](${md('/sitemap.xml')}): Every URL on the site`,
    '',
  ].join('\n')
}
