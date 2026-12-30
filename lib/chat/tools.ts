import { tool } from 'ai'
import { z } from 'zod'
import { projects } from '@/data/project'
import { sortProjects } from '@/lib/projects'
import { getNowPlaying } from '@/lib/spotify'

export const RESUME_URL = '/documents/myResume.pdf'

export const chatTools = {
  findProjects: tool({
    description:
      "Search Rohit's projects. Use for questions about what he has built or which projects use a technology.",
    inputSchema: z.object({
      query: z
        .string()
        .max(60)
        .optional()
        .describe(
          'A technology or keyword, e.g. "three.js" or "rust". Leave empty for all.',
        ),
    }),
    execute: async ({ query }) => {
      const q = query?.trim().toLowerCase()
      const list = sortProjects(projects).filter(
        (p) =>
          !q ||
          [p.title, p.description, ...p.tags, ...p.stack].some((s) =>
            s.toLowerCase().includes(q),
          ),
      )
      return list.slice(0, 6).map((p) => ({
        title: p.title,
        description: p.description,
        stack: p.stack,
        year: p.year,
        url: `/projects`,
        liveUrl: p.liveUrl ?? null,
        githubUrl: p.githubUrl,
      }))
    },
  }),

  nowPlaying: tool({
    description: 'What Rohit is listening to on Spotify right now.',
    inputSchema: z.object({}),
    execute: async () => {
      try {
        const song = await getNowPlaying()
        if (!song.isPlaying) return { isPlaying: false }
        return {
          isPlaying: true,
          title: song.title,
          artist: song.artist,
          songUrl: song.songUrl,
        }
      } catch {
        return { isPlaying: false }
      }
    },
  }),

  getResume: tool({
    description:
      "Link to Rohit's resume PDF. Use when someone asks for his CV or resume.",
    inputSchema: z.object({}),
    execute: async () => ({ url: RESUME_URL }),
  }),
}
