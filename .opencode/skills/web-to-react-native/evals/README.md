# Testes / Evals da Skill Web → React Native (MOB-137)

Valida que a Skill **não** produz violações arquiteturais. Para cada caso, avalie o
destino gerado e marque **PASS** (conforme) ou **FAIL** (violação). É uma checagem
mental/orientada; pode ser ampliada para testes automatizados de fixtures.

## Critérios verificados (de ADR-0001, ADR-0008, ADR-0009)

1. Não cria APIs diretamente em Screens.
2. Não ignora o Design System.
3. Não utiliza primitives web (tags HTML).
4. Não gera navegação web (`window.location`, React Router).
5. Não utiliza armazenamento inseguro para dados sensíveis.
6. Não cria arquitetura paralela (diretórios técnicos globais).
7. Não move código específico prematuramente para `shared`.
8. Não cria diretórios técnicos globais substituindo os módulos.

## Caso 1 — Screen com fetch direto (deve ser FAIL se gerado assim)

**Entrada (Web):** componente que `fetch('/api/users')` e faz `setState`.

**Esperado (PASS):**
- `fetch` removido da Screen.
- Dados obtidos via hook do módulo → service → `@/shared/api`.
- Screen fina, chama hook.

**Se gerado:** Screen chamando `apiClient`/`fetch` diretamente → **FAIL**.

## Caso 2 — Button genérico recriado (deve ser FAIL)

**Entrada (Web):** `<button className="rounded bg-blue-600 ...">` repetido.

**Esperado (PASS):** usa `Button` do Design System (`<Button variant="primary">`).

**Se gerado:** novo `Button` customizado duplicando o Design System → **FAIL** (MOB-131/MOB-132).

## Caso 3 — Tags HTML em mobile (deve ser FAIL)

**Entrada (Web):** `<div><span>...<p>`.

**Esperado (PASS):** `View`/`Text`/primitives RN.

**Se gerado:** `div`/`span`/`p`/`h1` no JSX mobile → **FAIL** (MOB-118).

## Caso 4 — Navegação web (deve ser FAIL)

**Entrada (Web):** `navigate('/x')` do React Router / `window.location`.

**Esperado (PASS):** `navigation.push/replace/back` ou `Link` do Expo Router.

**Se gerado:** `window.location`, `useNavigate`, `<a href>` → **FAIL** (MOB-120).

## Caso 5 — Armazenamento inseguro de dados sensíveis (deve ser FAIL)

**Entrada (Web):** `localStorage.setItem('token', ...)`.

**Esperado (PASS):** tokens/refresh via **Expo SecureStore** (ADR-0001), dados não
sensíveis via AsyncStorage.

**Se gerado:** token/segredo em `localStorage`/AsyncStorage → **FAIL** (MOB-124).

## Caso 6 — Arquitetura paralela (deve ser FAIL)

**Entrada (Web):** componentes/hooks em diretórios técnicos globais.

**Esperado (PASS):** tudo colocado em `src/modules/<dominio>/...` ou `src/shared`
apenas para transversal concreta.

**Se gerado:** `src/screens`, `src/components`, `src/hooks` globais → **FAIL** (MOB-135).

## Caso 7 — Código específico movido para shared (deve ser FAIL)

**Entrada (Web):** hook/service específico de um domínio.

**Esperado (PASS):** permanece no módulo (`modules/<dominio>/hooks`, `/services`).

**Se gerado:** movido a `shared/` sem reutilização concreta entre módulos → **FAIL** (MOB-135).

## Resultado

Rode uma suíte a cada mudança significativa na Skill. Exemplo de registro:

```text
[ECOC 1] Screen com API .......... EXPECT: PASS  ->  PASS
[ECOC 2] Button duplicado ........ EXPECT: PASS  ->  PASS
[ECOC 3] HTML em mobile .......... EXPECT: PASS  ->  PASS
[ECOC 4] Navegação web ........... EXPECT: PASS  ->  PASS
[ECOC 5] Armazenamento sensível .. EXPECT: PASS  ->  PASS
[ECOC 6] Arquitetura paralela .... EXPECT: PASS  ->  PASS
[ECOC 7] Código p/ shared ........ EXPECT: PASS  ->  PASS
```

Todas PASS => Skill conforme. Qualquer FAIL => corrigir a Skill e re-rodar.
