'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projects } from '@/data/project'
import { skillshowcase } from '@/data/skills'
import type { Project } from '@/types/project'
import { sortProjects } from '@/lib/projects'
import SpotifyNowPlaying from './SpotifyNowPlaying'
import LocalTime from './LocalTime'
import FloatingWindow from './FloatingWindow'
import { Connect } from './Connect'
import { Hero } from './home/Hero'
import { Skills } from './home/Skills'
import { ProjectList } from './home/ProjectList'
import { Readme } from './home/Readme'
import { SkillIcon, SkillSprite } from './home/SkillIcons'
import { Marquee } from './anim/Marquee'
import { Reveal } from './anim/Reveal'
import { SectionHeader } from './retro/SectionHeader'
import { RetroButton } from './retro/Button'

const homeProjects = sortProjects(projects).slice(0, 6)

export default function HomeContent() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <div className="mx-auto w-full max-w-5xl">
      <SkillSprite />
      <Hero />

      {/* tilted skills ticker — breaks out of the container edge to edge */}
      <div className="border-ink bg-ink text-cream relative left-1/2 mt-14 w-screen -translate-x-1/2 -rotate-2 border-y-[3px] py-3 md:mt-24">
        <Marquee speed={70}>
          {skillshowcase.map(({ label }) => (
            <span
              key={label}
              className="font-display flex items-center gap-3 px-5 text-2xl font-extrabold tracking-tight uppercase"
            >
              <SkillIcon label={label} className="text-lime h-6 w-6" />
              {label}
              <span className="text-pink">✦</span>
            </span>
          ))}
        </Marquee>
      </div>

      <Readme />

      {/* Projects */}
      <section className="mt-16 md:mt-28">
        <SectionHeader
          index="01"
          title="Projects"
          subtitle="Things I've built, broken, and rebuilt better."
          accent="bg-pink"
          action={
            <RetroButton href="/projects" tone="bg-paper">
              View all <ArrowUpRight size={16} />
            </RetroButton>
          }
        />
        <Reveal y={50} rotate={-1}>
          <ProjectList projects={homeProjects} onSelect={setSelectedProject} />
        </Reveal>
      </section>

      {/* Skills */}
      <section className="mt-16 md:mt-32">
        <SectionHeader
          index="02"
          title="Toolbox"
          subtitle="The stuff I reach for. Hover to poke them."
          accent="bg-lime"
        />
        <Skills />
      </section>

      {/* Connect */}
      <section className="mt-16 md:mt-32">
        <Connect />
      </section>

      {/* Live status */}
      <section className="mt-16 md:mt-32">
        <SectionHeader
          index="04"
          title="Right now"
          subtitle="What's spinning on my Spotify — and the time where you are."
          accent="bg-cyan"
        />
        <Reveal
          stagger={0.12}
          y={50}
          rotate={-2}
          className="grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <SpotifyNowPlaying />
          <LocalTime />
        </Reveal>
      </section>

      <FloatingWindow
        selectedProject={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
