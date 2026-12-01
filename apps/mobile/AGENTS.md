# Mobile App — Agent Instructions

This app lives in the monorepo at the repository root. **Read the root
[`AGENTS.md`](../../AGENTS.md) first** — it is the global entry point with the
source-of-truth hierarchy, architecture overview, code conventions and the AI directive.
Then consult the detailed guides in [`../../.agents/mobile/`](../../.agents/mobile/).

This file only adds app-specific notes that apply inside `apps/mobile`.

## Expo v57

Read the exact versioned docs at https://docs.expo.dev/versions/v57.0.0/ before writing any code.
Verify versions against `package.json` (see `.agents/mobile/stack.md`).

## Module organization

Code lives in `src/modules/<domain>` (primary unit) and `src/shared` (transversal resources).

Canonical flow per module: `Screen → Hooks/Controllers → Services/Use Cases → shared/api → Backend`.
Dependency direction: `modules → shared`; `shared` never imports `modules`.

## Rules

- Named exports only (never `export default`); export via an `index.ts` barrel per folder.
- One component per file.
- Screens live in `modules/<domain>/screens/<NomeScreen>/` and stay thin: no business logic and
  no direct API access. Screens consume module hooks; hooks consume services; services consume
  `@/shared/api`.
- Feature hooks in `modules/<domain>/hooks/`, services in `modules/<domain>/services/`, types in
  `modules/<domain>/types/`.
- Screen-only components in `screens/<NomeScreen>/components/`; module-shared components promote
  to `modules/<domain>/components/`.
- No empty folders; create `shared` subfolders only when there is real content.
- HTTP via `@/shared/api` (`apiClient`). Visual components and Screens never call `fetch` directly.
- Local state: `useState`/`useReducer`. Server state: TanStack Query. Global state: Jotai.
- Base API URL via `EXPO_PUBLIC_API_URL` (fallback in `src/shared/config/env.ts`).

See `.agents/mobile/limits.md` for the exhaustive list of forbidden patterns.
