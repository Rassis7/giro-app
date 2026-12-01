---
name: web-to-react-native
description: Convert Web/React patterns to React Native/Expo for the mobile platform. Use when creating or reviewing mobile Screens, translating HTML/Tailwind/React Router code, choosing Design System components, enforcing modular architecture and guardrails (no business logic in Screens, no direct API in visual components, no primitive duplication, no global technical folders), handling Safe Area, keyboard, gestures and list performance. Also a quick Web<->Native equivalence reference. Read ADRs as the architectural source of truth.
compatibility: opencode
metadata:
  audience: developers and AI agents building on the mobile platform
  source: ADR-0001, ADR-0008, ADR-0009, ADR-0010, ADR-0011
---

# Web → React Native / Expo (Mobile Platform)

Guia de conversão orientada por **intenção** de padrões Web para a plataforma mobile
(React Native + Expo + Expo Router + NativeWind + Design System próprio).

> **Fonte arquitetural:** consulte as ADRs como fonte de verdade. Em caso de conflito
> entre esta Skill e uma decisão registrada em ADR, a ADR vence.
>
> - ADR-0001 — Arquitetura base da plataforma mobile
> - ADR-0008 — Convenções para agentes e Skill do OpenCode (esta Skill)
> - ADR-0009 — Estrutura modular da aplicação mobile
> - ADR-0010 — Navegação e experiência nativa
> - ADR-0011 — Listas e performance

## Propósito e escopo

Converter código Web (React Web, HTML, Tailwind, React Router) para a plataforma
mobile preservando a **intenção** visual e comportamental — nunca apenas substituindo
sintaxe. A Skill também atua como guardrail arquitetural e referência rápida de
equivalências entre os dois ecossistemas.

Ela **orienta e valida** o trabalho, mas não substitui decisões arquiteturais humanas.
Sinalize violações e incompatibilidades, não corrija a arquitetura silenciosamente.

## Como usar

1. Confirme o módulo de destino (domínio) antes de criar arquivos.
2. Identifique a **intenção** de cada componente Web (função visual + interação).
3. Consulte `examples/` para padrões Web → Mobile já validados.
4. Prefira componentes do Design System antes de primitives brutas.
5. Aplique os guardrails arquiteturais ao final; rode os casos de `evals/` mentalmente.

## Arquitetura modular (ADR-0009)

A aplicação é organizada por **módulos de domínio/feature**, nunca por diretórios
técnicos globais (`src/screens`, `src/components`, `src/hooks` globais são proibidos).

```text
src/
  modules/<domain>/
    screens/<NomeScreen>/
      index.ts
      <NomeScreen>.tsx
      components/          # exclusivos desta tela
    components/            # compartilhados dentro do módulo
    hooks/                 # hooks de feature
    services/              # services / use cases
    schemas/
    state/
    types/
    utils/
  shared/
    design-system/         # Design System (tokens, primitives, compostos)
    components/
    hooks/
    services/
    api/                   # única porta de acesso HTTP
    schemas/
    state/
    types/
    utils/
    config/
```

Regras de organização:

- **1 módulo = 1 domínio coeso; 1 módulo = 1..N telas relacionadas.**
- Screens novas vão no módulo correto (`modules/<dominio>/screens/<NomeScreen>/`).
- Componente usado por uma única tela fica em `screens/<NomeScreen>/components/`.
- Componente usado por várias telas do mesmo módulo sobe para `modules/<dominio>/components/` (nunca para `shared`).
- `shared` apenas para responsabilidade transversal concreta ou reutilização real entre módulos. **Nada vai para `shared` por reutilização futura especulativa.**
- Evitar dependências internas entre módulos.
- Direção de dependência: `modules → shared`. `shared` nunca importa de módulos.
- **Named exports** apenas (nunca `export default`). Cada pasta com exportados reexporta via `index.ts`. Um componente por arquivo.

## Fluxo arquitetural padrão (ADR-0001)

```text
Screen
  ↓
Hooks / Controllers
  ↓
Services / Use Cases
  ↓
API Client (shared/api)
  ↓
Backend
```

| Camada | Responsabilidade | Proibido |
|---|---|---|
| Screen | Renderizar UI e delegar comportamento ao hook | Regra de negócio; chamada direta à API |
| Hooks/Controllers | Coordenar estado e comportamento da interface | Regras de domínio complexas; acesso direto ao fetch |
| Services/Use Cases | Encapsular chamadas, regras e integrações | Importar componentes React |
| API Client | Transporte HTTP, headers, erros, tokens, cancelamento | Conhecer domínios específicos |

## Interpretando a intenção (não a sintaxe)

Para cada elemento Web, determine:

1. **Função visual** — o que o usuário vê (título, botão primário, card, lista, modal).
2. **Interação** — o que acontece (navega, submete, expande, seleciona, arrasta).
3. **Tradução** — mapeie para o equivalente nativo mais adequado, considerando
   diferenças de UX (toque vs. clique, teclado, safe area, gestures, performance).

Exemplos: uma `<ul>` longa vinda de dados de servidor não é apenas um `View` — vira
uma lista virtualizada (`DataList`/`FlashList`). Um `<a href>` não vira só um
`Text` — vira navegação Expo Router. Um `onClick` de card não vira raw `Pressable`
se existir `ListItem`/`Card` com comportamento de toque no Design System.

## HTML → React Native (primitives)

| Web / HTML | React Native |
|---|---|
| `div`, `section`, `main`, `header`, `footer` | `View` |
| `span`, `p`, `h1`–`h6` | `Text` (use variante tipográfica) |
| `button` | `Pressable` ou componente `Button` do Design System |
| `a` | `Link` do Expo Router ou `Pressable` |
| `img` | `Image` (`Image` nativo / `expo-image`) |
| `input` | `TextInput` ou componente `Input` |
| `textarea` | `TextInput multiline` |
| `ul` / `ol` | `View` ou lista virtualizada (ver listas) |
| `li` | `View` / `Text` |
| `<select>` | lista/`Pressable` (não há `<select>` nativo) |
| `checkbox`/`radio` | switches/botões com estado gerenciado |
| `hover` (CSS) | estados de toque (`active`) / gesture |
| `localStorage` | AsyncStorage ou SecureStore conforme o dado |

**Regra:** impede o uso de tags HTML no código mobile. HTML não é válido em React
Native. Nunca escreva `div`, `span`, `p`, `h1`…`h6`, `<button>`, `<a href>`, `<img />`
no código mobile — use as primitives/componentes acima.

## Eventos Web → Native

| Web | React Native |
|---|---|
| `onClick` | `onPress` |
| `onChange` (input) | `onChangeText` |
| `onSubmit` / `form onSubmit` | `onPress` do botão / `handleSubmit` do RHF |
| `onKeyDown`/`onKeyUp` | gestures / `onSubmitEditing` do `TextInput` |
| `onFocus` / `onBlur` | `onFocus` / `onBlur` |
| `onScroll` | `onScroll` (listas) |
| `onMouseEnter/Leave` | não existe; use estados/gestures nativos |
| `window.location` / `history` | Expo Router (`navigation` helper) |
| `event.preventDefault()` | geralmente desnecessário; trate via gerenciamento de estado/validação |
| `onDrag`/`onDrop` | React Native Gesture Handler + Reanimated |

## React Router → Expo Router (ADR-0010)

- **Arquivos de rota** (`src/app/**`) são **finos**: apenas montam a Screen do módulo. Nunca contêm regra de negócio.
- **Navegação programática** via helper `navigation` (`@/shared/navigation`):
  - `navigation.push(href)` — empilha;
  - `navigation.replace(href)` — substitui (auth/logout);
  - `navigation.back()` — volta;
  - `navigation.present(href)` — modal (rota configurada `presentation: 'modal'`).
- **Grupos de rotas:** `(auth)` redireciona `/` se autenticado; `(app)` protegido, redireciona `/login` se desautenticado; `(public)` acessível sem auth.
- **Params:** leia via hook do Expo Router (ex.: `useLocalSearchParams`), não via objeto de props de rota do React Router.
- **Links:** `Link` do Expo Router (ou `navigation.push`); deep links via `parseDeepLink` + `useDeepLink` com allowlist.
- **Redirects:** protegidos via layout de grupo (`Stack.Protected` / middleware do grupo) nos arquivos de rota; nunca faça guard de navegação dentro da Screen.

Exemplo de rota fina:

```tsx
// src/app/(app)/profile.tsx
import { ProfileScreen } from '@/modules/user/screens/ProfileScreen';

export default function ProfileRoute() {
  return <ProfileScreen />;
}
```

## Tailwind → NativeWind + Design System (ADR-0001, ADR-0004)

- NativeWind preserva o modelo mental do Tailwind, mas **consumidores devem preferir a API semântica do Design System** quando existir componente equivalente.
- **Traduzir classes compatíveis:** `flex`, `gap`, `p-*`, `m-*`, `bg-*`, `text-*`, `rounded-*`, `w-*`, `h-*` funcionam via NativeWind.
- **Detectar comportamentos não equivalentes:** `hover:`, `focus:` estados, `active:`, `transition-*`, `shadow-*` web, `grid`, `z-index` em overflow, `position: fixed`, media queries — avalie e adapte ao contexto nativo (toque, elevação, safe area).
- **Preferir o Design System:** `Button`, `Text`, `Input`, `Card`, `Badge`, `Avatar`, `Modal`, `Sheet`, `ListItem`, `IconButton`, `FormField`, `EmptyState`, `LoadingState`, `ErrorState`.
- Usar classes NativeWind para layout/variações pontuais quando não houver componente do Design System, evitando repetição excessiva (ver guardrail MOB-133).

## Variants (ADR-0001, ADR-0004)

Preserve **variantes e contratos semânticos** sempre que possível ao converter:

```tsx
<Button variant="primary" size="md" />
<Button variant="ghost" size="sm" />
<Text variant="heading3" />
<Text variant="body" weight="semibold" />
```

O Design System usa `tailwind-variants` (padrão inspirado em Tailwind Variants) com
`variant` e `size`. Não substitua por classes soltas quando a variante semântica
atende o caso. Isso reduz retrabalho e mantém consistência.

## Incompatibilidades Web/Mobile (MOB-124)

Detecte e sinalize (não corrija silenciosamente, mas oriente):

- **APIs do browser:** `window`, `document`, `localStorage`, `fetch` direto, `navigator.*`, `URLSearchParams` — substitua por equivalentes Expo/RN ou `shared/api`.
- **CSS sem equivalente:** `display: grid`, `position: fixed/absolute` dependente de viewport, `hover`, `:focus-visible`, `box-shadow` web, media queries de dispositivo — adapte ao modelo nativo (colunas/flex, `elevation`, `active`).
- **Interação:** cliques dependem de mouse/hover; toque exige áreas adequadas (`hitSlop`, tamanhos mínimos).
- **Navegação:** URLs/histórico → Expo Router; deep links com allowlist.
- **Layout:** safe areas, teclado, `KeyboardAvoidingView`, gestures — ver abaixo.

## Safe Area (MOB-125, ADR-0010)

- `SafeAreaProvider` é configurado **uma única vez** no root layout (não adicionar).
- Telas usam **`SafeAreaScreen`** (`@/shared/components/safe-area`) em vez de `useSafeAreaInsets()` disperso.
- Use a prop `edges` para desativar regiões (ex.: telas com tab bar ou headless).
- **Nunca** espalhe `useSafeAreaInsets()` por múltiplos lugares quando `SafeAreaScreen` resolve.
- Identifique telas afetadas (tabs, headless, modais, inputs no rodapé) e aplique o padrão definido.

## Keyboard Handling (MOB-126, ADR-0010)

- Telas com inputs usam **`KeyboardScreen`** (`@/shared/components/keyboard`): `KeyboardAvoidingView` + `ScrollView` + `SafeAreaScreen`.
  - iOS → `behavior="padding"`.
  - Android → sem `behavior` (default `adjustResize`).
- Formulários curtos: `keyboardShouldPersistTaps="handled"`.
- **Chats e inputs persistentes** são caso especial: não use `KeyboardAvoidingView` com offset fixo; avalie `Keyboard` events + `keyboardVerticalOffset` ou estratégia própria do container.

## Gestures (MOB-127, ADR-0010)

- `GestureHandlerRootView` já envolve a árvore no root layout (não adicionar).
- Detectar interações dependentes de mouse/hover (drag, swipe, pinch, long press).
- Traduzir para padrões mobile com **React Native Gesture Handler + Reanimated**.
- `Sheet` do Design System é referência para gestos de arraste.
- **Evite** abstrações web inadequadas (simular drag com `onScroll`/`onTouchMove`).

## Performance de listas (MOB-128, ADR-0011)

- Listas pequenas/finitas (até ~10–20 itens): `ListScreen` (`@/shared/components/list`).
- Listas longas/datasets: **`DataList`** (`@/shared/components/list`, wrapper de `FlashList`). Chats e grandes históricos usam `DataList`.
- **Evitar `.map` ingênuo** quando inadequado (grandes datasets, dados que crescem).
- Paginar dados de servidor com `useInfiniteQuery` + `onEndReached`.
- `keyExtractor` com chave **estável** (id do domínio, nunca `index`).
- `renderItem` **memoizado** (componente de item estável, `memo`).
- Detectar listas grandes vindo de web e sugerir virtualização.

## Guardrails arquiteturais

Violações devem ser sinalizadas e corrigidas antes de finalizar.

- **MOB-129 — Regra de negócio em Screen:** detectar lógica inadequada (validação complexa, cálculos de domínio, chamadas de serviço) na Screen e mover para hook/service/use case do módulo.
- **MOB-130 — API em componente visual:** detectar `fetch`/apiClient direto em componente visual e direcionar para service/hook do módulo via `@/shared/api`.
- **MOB-131 — Duplicação de primitives:** consultar o Design System antes de criar; evitar componentes equivalentes aos existentes.
- **MOB-132 — Criação excessiva de genéricos:** exigir reutilização clara; se o uso for exclusivo de uma tela, manter como componente local `screens/<NomeScreen>/components/`, não genérico/no Design System.
- **MOB-133 — Repetição excessiva de NativeWind:** identificar padrões repetidos e sugerir abstração (variante de componente ou componente do módulo) apenas quando houver benefício real.

## Consulta a ADRs (MOB-134)

- Consultar ADR-0001 e ADRs relevantes (0004, 0008, 0009, 0010, 0011) como fonte arquitetural.
- Priorizar **decisões aceitas**. ADRs futuras/proposta devem ser tratadas com cautela.
- Registrar decisões arquiteturais novas que não estejam cobertas (propor nova ADR).

## Exemplos few-shot (MOB-136)

Consulte `examples/` para pares Web → Mobile já validados:

- `examples/form/` — formulário (RHF + Zod + Design System).
- `examples/card/` — card.
- `examples/list/` — lista (virtualizada e pequena).
- `examples/navigation/` — navegação (push/replace/back).
- `examples/modal/` — modal.
- `examples/details/` — tela de detalhes (params).
- `examples/chat/` — chat (lista + keyboard especial).
- `examples/multi-screen/` — múltiplas Screens no mesmo módulo.

## Testes / evals (MOB-137)

Antes de concluir, valide mentalmente (ou rode) que o resultado **não**:

- cria APIs diretamente em Screens;
- ignora o Design System;
- utiliza primitives web (tags HTML);
- gera navegação web (`window.location`, React Router);
- utiliza armazenamento inseguro;
- cria arquitetura paralela (diretórios técnicos globais substituindo módulos);
- move código específico prematuramente para `shared`;
- cria diretórios técnicos globais no lugar dos módulos.

Cases prontos em `evals/` para referência.

## Convenções de código

- Named exports apenas; nunca `export default`.
- Um componente por arquivo.
- `index.ts` reexportando em cada pasta com exportados.
- Estado local: `useState`/`useReducer`. Servidor: TanStack Query. Global client-side: Jotai.
- `shared/api` é a única porta de acesso HTTP.
