# Remotion Slidev Slideshow (Proof of Concept)

Create videos from Slidev-style markdown using Remotion, with built‑in transitions, theming, and a progress bar.

This project replaces the initial code-snippet demo with a Slideshow component that parses markdown into slides and renders them with Remotion transitions. It uses `@slidev/parser` for parsing and `@code-hike/lighter` for theme colors.

## Quick start

- Install dependencies

```bash
npm i
```

- Start Remotion Studio

```bash
npm run dev
```

Then open Remotion Studio in your browser. Select the `Main` composition.

## Author slides in markdown

Slides are authored as a single markdown string with `---` separators and optional per‑slide frontmatter. Edit the default content in `src/Root.tsx` under `defaultProps.markdown`, or change it live in Remotion Studio (the `markdown` prop is exposed via the schema).

Supported frontmatter per slide:

- title: string (optional)
- duration: number in seconds (required if you want custom timing; default is 5s)
- transition: one of `fade`, `slide`, `wipe`, `flip`, `clockWipe`, `iris`, `none` (default `fade`)
- transitionDuration: number of frames for the transition overlap (default 30)
- emotion: string used to tint the background in the simple demo renderer (`happy`, `sad`, etc.)

Example:

```
# Daily Routine
---
title: "Morning Vibes"
audio: morning-birds.mp3
duration: 3
transition: clockWipe
transitionDuration: 30
emotion: happy

# Wake Up!

- Stretch
- Drink Water
- Smile 😄

---
title: "Midday Boost"
duration: 5
transition: iris
transitionDuration: 20

# Midday Boost

- Take a walk
- Have a healthy snack
- Meditate for 5 minutes

---
title: "Evening Relaxation"
duration: 5
transition: slide
transitionDuration: 25
emotion: sad

# Evening Relaxation

- Read a book
- Listen to music
- Reflect on the day
```

Notes:

- Slide content is split by blank lines into simple blocks: H1 (`# Title`) and unordered lists (`- item`) are supported in the demo `Slide` renderer. Extend `Slide` in `src/Slideshow.tsx` to support richer content.
- `duration` is in seconds and converted to frames using the composition FPS (default 30).
- `transitionDuration` is in frames and defines the overlap between slides (used by `TransitionSeries`).

## Themes

Set the `theme` in `src/Root.tsx` (`defaultProps.theme`). Colors are provided by `@code-hike/lighter`. Available themes are listed in `src/calculate-metadata/theme.tsx` (for example: `dracula`, `nord`, `one-dark-pro`, `github-dark`, etc.).

Currently, only `markdown` is exposed in the Remotion schema (`src/calculate-metadata/schema.ts`). If you want to tweak `theme` via the Studio UI, uncomment the `theme` line in the schema and add a proper Zod enum.

## Render a video

From the workspace root:

```bash
# Render the default composition using default props
npx remotion render Main out.mp4
```

You can change FPS/size in `src/Root.tsx` or override via CLI flags. The total duration is computed in `calculate-metadata` based on slide durations and transition overlaps.

## What changed vs. main

The `slidev-markdown` branch introduces a new slideshow workflow:

- Replaced previous `MyVideo`/code-snippet demo with `Slideshow` and `ProgressBar`.
- Parse slides using `@slidev/parser`; compute timing in `src/calculate-metadata/calculate-metadata.tsx`.
- Added Remotion transitions (`@remotion/transitions`) and wired per‑slide `transition`/`transitionDuration`.
- Theme colors via `@code-hike/lighter`, exposed through `ThemeProvider`.
- Removed legacy code and public snippet files:
  - Deleted `public/code{1..3}.tsx`, `public/code4.swift`, `src/CodeTransition.tsx`, `src/Main.tsx`, `src/ReloadOnCodeChange.tsx`, `src/annotations/*`, `src/calculate-metadata/get-files.ts`, `src/calculate-metadata/process-snippet.ts`, `src/font.ts`, `src/utils.ts`.
- Updated dependencies (added `@slidev/parser`, `@remotion/transitions`, React 19).

See `git log` for full commit history on this branch.

## Scripts

- dev: Start Remotion Studio
- build: Bundle the Remotion project
- upgrade: Upgrade Remotion
- lint: Type-check and lint `src`

```bash
npm run dev
npm run build
npx remotion upgrade
npm run lint
```

## Docs & help

- Remotion fundamentals: https://www.remotion.dev/docs/the-fundamentals
- Remotion Discord: https://discord.gg/6VzzNDwUwV
- Report issues: https://github.com/remotion-dev/remotion/issues/new

## License

Note that for some entities a company license is needed. Read the terms: https://github.com/remotion-dev/remotion/blob/main/LICENSE.md
