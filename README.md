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

Edit `src/data/portfolio.ts` to update the profile, biography, education, timeline, skills, projects, email address, and social links. Keep the data accurate and verify every external URL before publishing or sharing the site.

**Important:** The current portfolio data contains sample names, contact details, schools, experience, projects, and `example.com` links. The portfolio owner must replace or confirm these values. Do not treat sample content as verified personal information.

## Quality checks

Run these from the repository root before considering the code ready:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

This repository is maintained as a source-code project. No hosting or deployment workflow is configured here.
