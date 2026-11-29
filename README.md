# Jojie's Portfolio

A personal portfolio website built with Next.js, React, TypeScript, and Tailwind CSS.

## Local development

Requirements: Node.js and npm.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |
| `npm run build` | Create a production build |

## Project structure

- `src/app/` — App Router pages, layout, and global styles
- `src/components/` — Shared UI components
- `src/data/portfolio.ts` — Centralized portfolio content

## Updating portfolio content

Edit `src/data/portfolio.ts` to update the profile, career objective, education, achievements, seminars and trainings, skills, projects, and contact details.

The current profile and academic information are based on the CV supplied by the portfolio owner. Skills and projects are intentionally empty because they were not listed in that CV. Add them only after the owner confirms the details. Review public contact information before publishing.

## Quality checks

Run these from the repository root before considering the code ready:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

This repository is maintained as a source-code project. No hosting or deployment workflow is configured here.
