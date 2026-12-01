# Exemplo Few-Shot — Navegação (Web → Mobile)

Traduzir navegação do React Router para o **Expo Router** (ADR-0010). Sempre via
helper `navigation` (`@/shared/navigation`) e rotas finas em `src/app/**`.

## Web (origem)

```tsx
// web/src/features/dashboard/Dashboard.actions.tsx
import { useNavigate } from 'react-router-dom';

export function DashboardActions() {
  const navigate = useNavigate();
  return (
    <div className="flex gap-2">
      <button onClick={() => navigate('/profile')}>Perfil</button>
      <button onClick={() => navigate('/login', { replace: true })}>Sair</button>
    </div>
  );
}
```

## Mobile (destino)

- `navigate('/profile')` → `navigation.push('/profile')`.
- `navigate('/login', { replace: true })` → `navigation.replace('/login')`.
- O caminho usa a rota Expo Router (grupo não entra no href: `(app)` não aparece no href — é `/profile`).
- Rotas ficam em `src/app/**` e são **finas** (montam a Screen do módulo).

### `src/app/(app)/profile.tsx` (rota fina)

```tsx
import { ProfileScreen } from '@/modules/user/screens/ProfileScreen';

export default function ProfileRoute() {
  return <ProfileScreen />;
}
```

### `src/modules/dashboard/screens/DashboardScreen/components/DashboardActions.tsx`

```tsx
import { navigation } from '@/shared/navigation';
import { Button } from '@/shared/design-system';

export function DashboardActions() {
  return (
    <>
      <Button variant="secondary" onPress={() => navigation.push('/profile')}>
        Perfil
      </Button>
      <Button variant="ghost" onPress={() => navigation.replace('/login')}>
        Sair
      </Button>
    </>
  );
}
```

## Notas

- **Nunca** usar `window.location`, `history`, `<a href>` ou React Router no mobile.
- **Nunca** colocar guard de rota na Screen — protected routes são resolvidas nos layouts de grupo (`(app)`, `(auth)`, `(public)`).
- **Modal routes:** declare `presentation: 'modal'` no Stack do grupo; abra com `navigation.present(href)`.
- **Params:** leia com `useLocalSearchParams()` do Expo Router (ex.: tela de detalhes).
- **Deep links:** `parseDeepLink` + `useDeepLink`, apenas caminhos em allowlist.
