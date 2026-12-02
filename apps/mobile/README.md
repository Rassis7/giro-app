# Giro Mobile (`@base/mobile`)

App mobile **React Native + Expo SDK 57** deste monorepo. Redeve orientação global do
[`AGENTS.md`](../../AGENTS.md) na raiz e da documentação em
[`.agents/mobile/`](../../.agents/mobile/), e segue o Skill
[`web-to-react-native`](../../.opencode/skills/web-to-react-native/SKILL.md) para conversões
Web → RN.

## Stack

- **Expo SDK 57** (React Native 0.86, React 19.2) com **Expo Router** (roteamento por arquivos) e
  **typed routes** habilitado.
- **TanStack Query** (estado de servidor), **Jotai** (estado global), **React Hook Form + Zod**
  (formulários), **NativeWind** (estilos), **Expo SecureStore** (refresh token).
- **Storybook** (on-device) e **vitest** + `@testing-library/react-native` (testes).

## Estrutura

```
src/
├── app/        # Expo Router (rotas)
└── modules/    # por domínio (auth, home, history, settings)
    └── <domínio>/
        ├── screens/    # NomeScreen
        ├── hooks/      # useNome
        ├── services/   # NomeService
        └── schemas/    # nomeSchema (Zod)
└── shared/     # transversal (api, design-system, observability, session, …)
```

Regras: `modules → shared` (shared nunca importa modules); sem pastas técnicas globais
(`src/screens`, `src/components` não existem); Screens finas (sem negócio, sem `fetch`
direto — só via `@/shared/api`).

## Começando

```bash
npm install              # na raiz do monorepo (não rode dentro de apps/mobile)
npm run dev:mobile       # na raiz, ou `npx expo start` aqui
```

- App local espera a API em `http://localhost:3000` (`EXPO_PUBLIC_API_URL`, ver
  [`app.config.ts`](app.config.ts) e [`.env.example`](.env.example) — default em `development`).
- Web: `npm run web`; iOS/Android: `npx expo run:ios|android` (dev build, não Expo Go, para a
  stack atual).

Validação: `npm run validate` (lint → typecheck → testes).

## Ambientes e build (EAS)

Perfis em `eas.json`: **development** (local), **preview** (canal `preview`,
distribuição interna) e **production** (canal `production`, loja).
`runtimeVersion: fingerprint` — mudança nativa exige novo build; JS/assets vão por OTA no canal
correto. Nunca enviar mudança nativa via OTA.

## Configuração de identidade do Giro

Este app foi adaptado do boilerplate para o Giro. Antes de distribuir, configure os valores
próprios do produto:

- `app.config.ts`: nome `Giro`, slug e scheme `giro`. O bundle ainda usa o padrão herdado
  `com.baseweb.mobile`; defina `APP_BUNDLE_IDENTIFIER_BASE` com o identificador oficial do Giro
  antes de gerar builds para distribuição.
- `eas.json`: URLs `PREVIEW_API_URL`/`PRODUCTION_API_URL` (placeholders) e projeto EAS
  (`PLACEHOLDER_EAS_PROJECT_ID` em `app.config.ts`).
- Sentry/PostHog: `EXPO_PUBLIC_SENTRY_DSN` (opcional), `PLACEHOLDER_ORG`/`PLACEHOLDER_PROJECT`
  (plugin), `EXPO_PUBLIC_POSTHOG_KEY` (reservado).
- Antes de publicar, confira os placeholders e valores herdados listados no
  [README raiz](../../README.md#identidade-e-configuração-do-giro).

Sempre rode `npm run validate` antes de concluir mudanças em `apps/mobile`.
