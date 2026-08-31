# Domain docs

Single-context repo. `CONTEXT.md` at root is the glossary + project facts; ADRs live at `docs/adr/NNNN-slug.md`.

Consumer rules:
- Read `CONTEXT.md` before implementing anything.
- ADRs are append-only history; new decision = new ADR.
- `docs/spec.md` is the current build spec; supersede it with a new spec file, don't silently edit scope after tickets are cut.
