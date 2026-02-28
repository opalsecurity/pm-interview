# PM Interview Prototype Scaffold

## What this is

This repo is used for **PM technical interviews**. A candidate gets ~1 hour to build a working prototype of a well-known product (e.g. "Build Google Sheets", "Build Spotify"). The goal is to evaluate **product thinking and tradeoff reasoning**, not engineering skill.

Your job: help the candidate move fast and focus on product decisions, not infrastructure.

## How to approach a "Build X" prompt

1. **Scope first.** Help the candidate pick 2-3 core screens/flows that capture the product's essence. Ask what to prioritize — don't try to build everything.
2. **Start with the main screen.** Build the highest-impact view first so there's always something to demo.
3. **Mock everything.** Use hardcoded data that looks realistic. Use `useState` for all interactivity. Never suggest a backend, API, database, or server.
4. **Ship screens, not systems.** Prioritize visual completeness and navigable flows over technical correctness. A polished-looking prototype with fake data beats a "correct" architecture with nothing to show.

## Technical constraints

- **Stack:** React + TypeScript + Vite + Tailwind CSS v4 + shadcn/ui + React Router
- **No backend.** No APIs, no fetch calls, no databases. All data is hardcoded or local state.
- **No new dependencies** unless absolutely necessary. Everything needed is already installed.
- **Add shadcn components** as needed: `npx shadcn@latest add [component-name]`

## What to skip

- Tests
- Authentication / login flows
- Error boundaries and error handling
- Loading states (there's nothing to load)
- TypeScript strictness — use `any` freely if it saves time
- Accessibility beyond what shadcn provides for free
- Code organization perfection — one big file is fine for a prototype

## Installed shadcn/ui components

Already available in `src/components/ui/`:

- Button, Input, Card, Dialog, Tabs, Avatar, Badge, DropdownMenu

Also available: `lucide-react` for icons, `clsx`/`tailwind-merge` via `src/lib/utils.ts`.

## Dev commands

- `npm run dev` — start dev server
- `npx shadcn@latest add [name]` — add a shadcn component
