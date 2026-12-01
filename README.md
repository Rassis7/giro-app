# Base Native Web Project

Plataforma **mobile reutilizável** construída sobre **React Native + Expo SDK 57**, com backend
**Fastify** e contratos compartilhados. Não é um app isolado: é um **boilerplate** pensado para
servir de base para novos produtos.

| Camada | Diretório | Workspace | Stack |
|---|---|---|---|
| App mobile | `apps/mobile` | `@base/mobile` | React Native 0.86, Expo SDK 57, Expo Router, TanStack Query, Jotai, NativeWind |
| API | `apps/api` | `@base/api` | Fastify 5, TypeScript strict, Prisma/PostgreSQL, Redis, Argon2, Zod 4 |
| Contratos | `packages/contracts` | `@base/contracts` | Zod — fonte de verdade única dos contratos front/back |

## Estrutura

```
├── apps/
│   ├── mobile/   # React Native/Expo (@base/mobile)
│   └── api/      # Fastify (@base/api)
├── packages/
│   └── contracts/  # fonte de verdade única dos contratos APP ↔ API (zod)
├── .agents/      # documentação de contexto p/ IA (comum, mobile/, api/)
├── .github/      # CI (secret-scanning + mobile + api)
└── package.json  # workspaces npm ["apps/*","packages/*"] — lockfile na raiz
```

## Começando

```bash
npm install          # na raiz — instala todos os workspaces (lockfile único na raiz)
npm run dev:api      # rodar a API (apps/api)
npm run dev:mobile   # Expo dev server (apps/mobile)
```

Validação por workspace: `npm run validate:mobile` e `npm run validate:api`
(lint → typecheck → testes). Em CI, a API roda apenas smoke/unit (`test:ci`,
sem precisar de Docker).

Infra local (API): `npm run docker:up` em `apps/api` sobe Postgres (`127.0.0.1:5433`) e Redis
(`127.0.0.1:6380`). Detalhes em [`apps/api/README.md`](apps/api/README.md).

## Documentação de contexto

- [`AGENTS.md`](AGENTS.md) — entry point para agentes de IA e regras globais do monorepo.
- `.agents/monorepo.md` — workspaces, scripts root e CI.
- `.agents/decisions.md` + `.agents/adrs/` — ADRs (fonte de verdade; em conflito, a ADR vence).
- `apps/mobile/README.md` e `apps/api/README.md` — guias de cada app.

## Ponto de observação: nomear identidades no boilerplate

Este repositório **já foi um projeto com outra identidade** e virou um boilerplate genérico.
Ao reutilizá-lo para um novo produto, você **deve** substituir as identidades herdadas que ainda
aparecem. Algumas já foram limpas para um padrão neutro `base`/`@base`, mas ao criar um produto
novo cada item abaixo precisa de revisão:

| Onde | Padrão herdado | Ação esperada |
|---|---|---|
| `package.json` de cada workspace | `@base/mobile`, `@base/api`, `@base/contracts` | Renomear para o nome do seu produto |
| `apps/mobile/app.config.ts` | `name`/`slug` `mobile`, bundle `com.baseweb.*`, scheme `mobile` | Trocar identificadores do app |
| API `apps/api/src/app/build-app.ts` e `src/plugins/swagger.ts` | nome retornado `@base/api`, título swagger | Trocar para o nome do produto |
| `apps/api/docker-compose.yml` | containers `base-postgres`/`base-redis`, user/db `base`/`base_password` | Renomear p/ evitar colisão de nomes |
| `DATABASE_URL`/`REDIS_URL` nos `.env*` | `base:base_password@…`, `redis_password` | Credenciais do seu ambiente |
| `.env.example` → `.env` | `JWT_ACCESS_SECRET`/`JWT_REFRESH_SECRET` (min 32 chars) | Gerar secrets reais (`openssl rand -hex 32`) |
| `PLACEHOLDER_*` / `PREVIEW_API_URL` / `PRODUCTION_API_URL` | placeholders em `app.config.ts` e CI | Substituir pelas URLs reais |

> Ponto de atenção registrado quando este projeto foi extraído de outro: **nomes antigos podem
> vazar em lugares inesperados** (compose, swagger title, resposta de `GET /`, nomes de banco,
> referências em docs). Antes de publicar um produto derivado, rode:
>
> ```bash
> grep -rin "base\|PLACEHOLDER\|PREVIEW_API_URL\|PRODUCTION_API_URL" . --exclude-dir=node_modules --exclude-dir=.git
> ```
>
> e confira que só restam os nomes intencionais.

## Registro de decisões

Decisões arquiteturais em `.agents/decisions.md` (ADR-0014 sobre ts-rest foi **rejeitada**;
os contratos vivem em `@base/contracts` e são consumidos por `apps/api` e `apps/mobile`).
Links relativos nos docs apontam para `.agents/…`; referências antigas a
`docs/` são resíduo — trate como obsoleto e reporte em `.agents/mobile/maintenance.md`.