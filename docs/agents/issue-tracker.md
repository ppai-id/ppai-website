# Issue tracker

Local markdown. Tickets live at `.scratch/<feature>/issues/*.md`, one file per ticket, filename `NN-slug.md`.

Working convention:
- `to-tickets` writes tracer-bullet tickets with blocking edges declared as `Blocked by: NN`.
- `implement` works one ticket per fresh context, blockers first.
- A ticket is done when its acceptance criteria pass and `code-review` on the diff is clean.

Vikunja umbrella for this repo's builds: task #32 in project "🤖 PPAI" (https://172.21.0.1:3456, API key in agent memory). Local files are the source of truth for build tickets; Vikunja tracks the umbrella only.
