import type { Project } from '@/types/project'

export const projects: Project[] = [
  {
    slug: 'yeet-ui',
    title: 'YEET/UI',
    description:
      'A loud, GSAP-animated component library for plain HTML: chunky ink borders, hard shadows and buttery motion. Plain classes plus one yeet.init() call, no framework needed.',
    tags: ['GSAP', 'VANILLA JS', 'CSS', 'UI LIBRARY', 'WEB AUDIO'],
    status: 'live',
    year: 2026,
    githubUrl: 'https://github.com/Rohit-48/Yeet-UI',
    liveUrl: 'https://yeet-ui.vercel.app',
    featured: true,
    pinned: 1,
    stack: ['JavaScript', 'GSAP', 'CSS', 'Vite', 'Web Audio API'],
    imageUrl: '/images/projects/yeet-ui.png',
    content: `## What It Is

yeet/ui is an in-house component library with loud colors, chunky ink borders, hard offset shadows and smooth GSAP motion. Components are plain HTML classes and \`data-*\` attributes wired up by one \`yeet.init()\` call, so it drops into plain HTML, React, Vue, Astro or anything else that renders HTML.

## Core Features

- **24 Components** - from buttons, tabs and modals to a working tape recorder, a POS receipt machine and a mechanical keyboard
- **No Build Step** - CSS classes, data attributes and a single init call
- **Synthesized Sound** - every click, beep and printer buzz is generated with the Web Audio API, so there are no audio files to ship
- **Showcase Site** - five pages with live demos, copy-paste code, API tables, design tokens, a theme remixer and ⌘K search
- **Accessible Motion** - respects prefers-reduced-motion everywhere

## The Headliners

- **Keyboard** - a 65% mechanical keyboard that mirrors real keypresses, plays thock, clicky or creamy switch sounds and shows live WPM
- **Receipt Machine** - a POS terminal that beeps items in, runs a fingerprint scan and prints a receipt line by line before tearing it off
- **Field Recorder** - a tape recorder component with a blueprint sheet

## Stack

- **GSAP 3** - ScrollTrigger, Flip, Draggable and Inertia
- **Vanilla JS** - behaviours and the yeet.init() API
- **CSS Custom Properties** - design tokens and theming
- **Vite** - dev server and production build
- **Web Audio API** - the synthesized sound kit

## Run Commands

\`\`\`bash
npm install
npm run dev     # showcase site at http://localhost:5173
npm run build   # production build to dist/
\`\`\``,
  },
  {
    slug: 'kanso',
    title: 'KANSO UI',
    description:
      'Minimal, accessible React components you copy into your app and own. Built with Tailwind CSS v4 and Radix, served in the shadcn registry format.',
    tags: ['REACT', 'NEXT.JS', 'TAILWIND', 'RADIX', 'SHADCN'],
    status: 'live',
    year: 2026,
    githubUrl: 'https://github.com/Rohit-48/Kanso',
    liveUrl: 'https://konsa.rohitxyz.me',
    featured: true,
    pinned: 2,
    stack: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Radix UI'],
    imageUrl: '/images/projects/kanso.png',
    content: `## What It Is

Kanso UI is a set of minimal, accessible React components that you copy into your app and own. Each component is published in the shadcn registry format, so it can be added with one CLI command and then edited freely.

## Core Features

- **Copy And Own** - components live in your codebase, not in a dependency
- **One-Command Install** - every component is served as registry JSON for the shadcn CLI
- **Accessible By Default** - built on Radix primitives
- **Docs That Generate Themselves** - the docs page, sidebar link, search entry and registry JSON all come from one metadata entry
- **Blocks And Themes** - larger compositions plus switchable themes

## Stack

- **Next.js 16 + React 19** - documentation site
- **Tailwind CSS v4** - styling
- **Radix UI** - accessible primitives
- **Shiki** - code highlighting in the docs
- **shadcn registry** - distribution format

## Run Commands

\`\`\`bash
npm install
npm run dev        # http://localhost:3000 (rebuilds the registry first)
npm run build      # registry + production build
npm run registry   # regenerate public/r/*.json only
\`\`\``,
  },
  {
    slug: 'jjk-news-times',
    title: 'JUJUTSU CHRONICLE',
    description:
      "A Jujutsu Kaisen news site styled like a vintage broadsheet newspaper: masthead, breaking-news ticker, drop caps and an editor's seal, covering Culling Game and anime updates.",
    tags: ['REACT', 'VITE', 'TYPESCRIPT', 'GSAP', 'EDITORIAL'],
    status: 'live',
    year: 2026,
    githubUrl: 'https://github.com/Rohit-48/JJK-News-Times',
    liveUrl: 'https://jjknews.netlify.app',
    featured: true,
    pinned: 3,
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP'],
    imageUrl: '/images/projects/jjk-news-times.webp',
    content: `## What It Is

Jujutsu Chronicle is a fan news site for Jujutsu Kaisen, designed as a printed broadsheet from the "Tokyo Prefectural Jujutsu High Press Office". Anime, manga and event news is laid out with the typography and furniture of a real newspaper.

## Core Features

- **Newspaper Layout** - masthead with kanji seals, issue line, multi-column body copy and drop caps
- **Breaking News Ticker** - a scrolling wire of the latest headlines
- **Front Page And Archive** - lead story, "also breaking" sidebar and a full article archive
- **Article Pages** - each story gets its own routed page
- **Editor's Seal** - rumours are flagged as unconfirmed unless there is an official source
- **JSON-Driven Content** - stories load from a single news.json file

## Stack

- **React 19 + TypeScript** - UI and pages
- **React Router** - front page, archive and article routes
- **Vite** - dev server and build
- **Tailwind CSS v4** - styling
- **GSAP + Framer Motion** - ticker and page animation
- **Ouroboros** - display typeface for the masthead

## Run Commands

\`\`\`bash
bun install
bun run dev
bun run build
\`\`\``,
  },
  {
    slug: 'glade-engine',
    title: 'GLADE ENGINE',
    description:
      'A small 3D game engine written in Rust on top of wgpu, with a hand-drawn ink look, day and night, weather, physics and hot reload. Two sample games run on it, including a cosy solarpunk plant shop.',
    tags: ['RUST', 'WGPU', 'GAME ENGINE', '3D', 'BLENDER'],
    status: 'wip',
    year: 2026,
    githubUrl: 'https://github.com/Rohit-48/glade-engine',
    featured: true,
    stack: [
      'Rust',
      'wgpu',
      'WGSL',
      'Rapier',
      'hecs',
      'egui',
      'kira',
      'Blender',
    ],
    imageUrl: '/images/projects/glade-engine.webp',
    content: `## What It Is

Glade Engine is a reusable 3D engine for making many small and medium games. Every game picks its own look and switches on only the parts it needs. It's still being built, and two sample games already run on it.

## The Sample Games

- **The Plant Shop** - a calm first-person game about a plant shop in a parked spacecraft. Pot, plant and water by hand, work out what customers want, and look after a small farm on the roof
- **The Glade** - a quiet little scene with soft painted light, thick grass and glass, where a small creature walks up to a lantern and wakes it

## What The Engine Does

- **Looks** - painted light with colour ramps, ink outlines, shadows, fog, bloom, glass and grass that moves in the wind
- **Day And Weather** - sun, moon and stars that follow the clock, clouds with shadows, rain, wet ground and mist
- **Movement** - first-person walking, physics, lifts, and skeletal characters with blended animations
- **Game Parts** - scenes in text files, saved games, menus, settings, sounds and music
- **Hot Reload** - models, scenes, shaders and colours update while the game runs
- **Testing** - games can run without a window and take screenshots that come out the same every time

## Speed

GPU time per frame at 1920x1080 on an RTX 3050 laptop. 60 FPS allows 16.6 ms.

- **Plant shop, morning** - 4.1 ms
- **Plant shop, rain** - 5.9 ms
- **The glade** - 4.4 ms

## Stack

- **Rust** - the engine and both games
- **wgpu + WGSL** - rendering through Vulkan
- **Rapier** - physics
- **hecs** - entity component system
- **kira** - audio
- **egui** - menus and the live style panel
- **Blender** - models

## Run It

Needs Windows 10 or 11, a graphics card with Vulkan, and Rust.

\`\`\`bash
git clone https://github.com/Rohit-48/glade-engine.git
cd glade-engine
cargo run --release -p plant_shop
\`\`\``,
  },
  {
    slug: 'retro-desk',
    title: 'RETRO DESK',
    description:
      'A cozy, interactive 3D retro gaming desk built while learning Three.js and Blender: a playable CRT monitor, pixel-art posters, a neon sign and desk toys that react when you hover them.',
    tags: ['THREE.JS', 'BLENDER', 'REACT', 'TYPESCRIPT', '3D'],
    status: 'live',
    year: 2026,
    githubUrl: 'https://github.com/Rohit-48/cyberdesktop',
    liveUrl: 'https://cyberdeskop.netlify.app',
    featured: true,
    stack: ['Three.js', 'Blender', 'React', 'TypeScript', 'Vite'],
    imageUrl: '/images/projects/retro-desk.webp',
    content: `## What It Is

Retro Desk is my learning project for Three.js and Blender. It's a late-night gamer's desk modelled in Blender and rendered in the browser with Three.js. There's a chunky CRT computer, a console, posters for made-up arcade games and a glowing HACKATHON neon sign.

## Things To Poke At

- **Playable Monitor** - click the CRT to play a tiny pixel platformer on the screen
- **Hover Everything** - the lamp, headphones, cactus, coffee cup, handheld and other desk toys react when you hover them
- **Pixel Mascot** - a little pixel character who also shows up on the loading screen
- **Retro Details** - a digital clock, game cartridges, floating coin blocks and pixel clouds

## What I Learned

- **Blender** - modelling and materials for a stylised low-poly scene
- **Three.js** - scenes, cameras, lighting and pointer interaction for hover and click
- **Shipping 3D On The Web** - keeping assets light and adding a loading screen

## Stack

- **Three.js** - real-time 3D rendering
- **Blender** - modelling and texturing
- **React + TypeScript** - UI and app shell
- **Vite** - dev server and build`,
  },
  {
    slug: 'hubeee',
    title: 'DEVHUB',
    description:
      'A terminal-based workspace manager that scans your project root, tracks git state, scores project health, and gives you a keyboard-driven dashboard for active work.',
    tags: ['RUST', 'RATATUI', 'CLI', 'GIT2', 'SERDE'],
    status: 'live',
    year: 2026,
    githubUrl: 'https://github.com/Rohit-48/HUBEEE',
    featured: true,
    stack: ['Rust', 'Ratatui', 'Crossterm', 'Clap', 'Git2'],
    imageUrl: '/images/projects/hubeee.svg',
    content: `## What It Is

DevHub is a terminal-first workspace manager for developers. It scans a real project root like \`~/Dev\`, detects project types, persists metadata, and surfaces git and task context through a keyboard-driven TUI.

## Core Features

- **Workspace Scanning** - detect direct-child projects across Rust, Node.js, React, Next.js, Python, Go, C/C++, Git, and unknown folders
- **TUI Dashboard** - browse projects with status badges, git branch details, changed-file counts, tasks, and recent files
- **Live Search** - filter by project name, type, tags, status, starred, stale, and archived states
- **Git Integration** - inspect status, pull, add all changes, and create commits from inside the dashboard
- **Health Scoring** - compute project health and inspect the factors behind the score
- **Idea Vault + Sessions** - capture ideas, convert them into projects, and save or restore workspace sessions

## Stack

- **Rust** - core application and CLI runtime
- **Ratatui** - terminal user interface rendering
- **Crossterm** - terminal events and screen management
- **Clap** - command parsing for CLI flows
- **Git2** - repository inspection and git actions
- **Serde / Serde JSON** - persisted metadata, sessions, and config

## Run Commands

\`\`\`bash
cargo build --release
./target/release/devhub

# Optional custom root
./target/release/devhub --path ~/Projects
\`\`\``,
  },
  {
    slug: 'My-Crate',
    title: 'My-Crate',
    description:
      'my-crate is a lightweight, self-hosted publishing system built for Obsidian users who want full control over their knowledge. It transforms markdown notes into a fast, customizable, and developer-friendly website, without subscription lock-in.',
    tags: [
      'RUST',
      'CARGO',
      'ASTRO',
      'MD',
      'HONO.JS',
      'TYPESCRIPT',
      'TAILWIND',
      'SQLITE',
    ],
    status: 'live',
    year: 2026,
    githubUrl: 'https://github.com/Rohit-48/My-Crate',
    liveUrl: 'https://logs.rohitxyz.me',
    featured: true,
    stack: [
      'Rust',
      'Cargo',
      'Astro',
      'MD',
      'Hono.js',
      'TypeScript',
      'Tailwind CSS',
      'SQLite',
    ],
    imageUrl: '/images/projects/my-crate.png',
    content: `## What It Is

My-Crate is a lightweight, self-hosted publishing system built for Obsidian users who want full control over their knowledge. It transforms markdown notes into a fast, customizable, and developer-friendly website, without subscription lock-in.

## Features

- **Customizable** - fully customizable theme and layout
- **Fast** - built with Astro for fast page loads
- **Developer-friendly** - built with TypeScript for type safety
- **Accessible** - built with Tailwind CSS for accessible styling
- **SQLite** - built with SQLite for database storage
- **Hono.js** - built with Hono.js for server-side rendering
- **MD** - built with MD for markdown parsing
- **Astro** - built with Astro for static site generation
- **Cargo** - built with Cargo for package management
- **Rust** - built with Rust for the backend

## Stack

- **Rust** - backend
- **Cargo** - package management
- **Astro** - static site generation
- **MD** - markdown parsing
- **Hono.js** - server-side rendering
- **TypeScript** - type safety
- **Tailwind CSS** - accessible styling
- **SQLite** - database storage

## Architecture

- **Rust** - backend
- **Cargo** - package management
- **Astro** - static site generation
- **MD** - markdown parsing
- **Hono.js** - server-side rendering
- **TypeScript** - type safety
- **Tailwind CSS** - accessible styling
- **SQLite** - database storage

## Run Commands

\`\`\`bash
# Run the project
npm run dev

# Build the project
npm run build

# Run the project in production
npm run start
\`\`\``,
  },
  {
    slug: 'cyberdeck',
    title: 'CYBERDECK',
    description:
      'A project and task management web app inspired by the Cyberpunk aesthetic.',
    tags: ['NEXT.JS', 'TYPESCRIPT', 'REACT', 'SHADCN'],
    status: 'live',
    year: 2025,
    githubUrl: 'https://github.com/Rohit-48/CYBERDECK',
    liveUrl: 'https://cyberchoom.netlify.app/',
    featured: true,
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Shadcn UI'],
    imageUrl: '/Projects/Cyberdeck.png',
    content: `## Overview

CYBERDECK is a task management app with a Cyberpunk visual identity.

## Features

- **Task Creation** - create, edit, delete tasks with priority levels
- **Project Organization** - group tasks into projects with progress tracking
- **Neon UI** - full cyberpunk design system
- **Responsive** - works across desktop and mobile

## Stack

Next.js + TypeScript + Tailwind CSS + Shadcn UI. Deployed on Netlify.`,
  },
  {
    slug: 'Neurolink',
    title: 'NEUROLINK',
    description:
      'NeuroLink Monorepo v2.0 - peer-to-peer file sharing across devices on the same local network with dual runtime support: Express (Node.js) and Rust (Axum).',
    tags: ['RUST', 'AXUM', 'EXPRESS', 'NODE.JS', 'TYPESCRIPT'],
    status: 'live',
    year: 2026,
    githubUrl: 'https://github.com/Rohit-48/Neurolink',
    featured: true,
    stack: ['Rust', 'Axum', 'Express', 'Node.js', 'TypeScript'],
    imageUrl: '/Projects/neurolink.png',
    content: `## Overview

NeuroLink Monorepo v2.0 - two separate apps in one repo:

- **neurolink** (Express, Node.js) in \`apps/neurolink\`
- **neurolinkrs / neurolinkd** (Rust, Axum) in \`apps/neurolinkrs\`

## Run Commands

\`\`\`bash
# Express app (default 3000)
npm run dev:neurolink

# Rust app (default 3001)
npm run dev:neurolinkrs

# Rust daemon (default 3001)
npm run dev:neurolinkd
\`\`\`

## Core Features (Both Apps)

- **Batch Upload** - folder-first flow + multi-file fallback via web UI
- **File Listing** - list uploaded files and batches
- **Individual Download** - download single files
- **Batch Archive** - download batch as ZIP
- **Diff Download** - download differences between batches

## Common Endpoints

\`\`\`
GET  /
GET  /health
GET  /files
GET  /uploads
GET  /shared/:filename
GET  /download/batch/:batch_id
POST /transfer/init
POST /transfer/chunk
POST /transfer/complete
\`\`\`

## CLI Banners

Each CLI prints a colored ASCII banner on launch:
- **neurolink** - NEUROLINK · Express Runtime
- **neurolinkrs** - NEUROLINKRS 2.0 - Rust Service
- **neurolinkd** - NEUROLINKD 2.0 - Rust Daemon

## Stack

Rust + Axum + Express + Node.js + TypeScript.`,
  },
  {
    slug: 'task-rs',
    title: 'TASK.RS',
    description:
      'A blazingly fast task manager built with Rust backend and React frontend.',
    tags: ['RUST', 'REACT', 'ACTIX-WEB', 'TYPESCRIPT'],
    status: 'live',
    year: 2025,
    githubUrl: 'https://github.com/Rohit-48/Task-M',
    featured: false,
    stack: ['Rust', 'Actix-web', 'React', 'TypeScript'],
    imageUrl: '/Projects/tm.png',
    content: `## Motivation

Most todo apps are slow. TASK.RS uses a Rust backend for zero-overhead data handling paired with a lightweight React frontend.

## Architecture

- **Actix-web** - async HTTP server
- **TypeScript React** - full type safety frontend
- **Optimistic updates** - UI updates immediately, syncs async`,
  },
  {
    slug: 'yappington',
    title: 'YAPPINGTON',
    description:
      'The ultimate yap log template for techies. Minimalist and monochrome.',
    tags: ['NEXT.JS', 'TYPESCRIPT', 'MDX', 'CSS'],
    status: 'live',
    year: 2025,
    githubUrl: 'https://github.com/Rohit-48/Yappington',
    featured: false,
    stack: ['Next.js', 'TypeScript', 'MDX', 'CSS'],
    imageUrl: '/Projects/p1.png',
    content: `## What It Is

A blog template for developers who want to write without fighting tools. Clone, write MDX, deploy.

## Stack

- **Next.js** - static generation for zero-latency loads
- **TypeScript** - type safety
- **MDX** - blog posts with React component support
- **CSS** - custom styling, no heavy libraries`,
  },
  {
    slug: 'yapitte',
    title: 'YAPITTE',
    description: 'A social media platform built with Django and Python.',
    tags: ['DJANGO', 'PYTHON', 'SQL', 'TAILWIND'],
    status: 'live',
    year: 2025,
    githubUrl: 'https://github.com/Rohit-48/Django-Project',
    featured: false,
    stack: ['Django', 'Python', 'SQL', 'Tailwind CSS'],
    imageUrl: '/images/projects/yapitte.png',
    content: `## Overview

Yapitte is a social media platform built from scratch with Django.

## Features

- **User Authentication** - register, login, logout
- **Post Creation** - create and publish content
- **User Profiles** - view profiles and follow users
- **Feed** - chronological feed from followed users`,
  },
]
