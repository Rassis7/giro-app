# Exemplo Few-Shot — Tela de Detalhes (Web → Mobile)

Converter uma tela de detalhes que lê `params` da rota (React Router → Expo Router).

## Web (origem)

```tsx
// web/src/features/product/ProductDetail.tsx
import { useParams, useNavigate } from 'react-router-dom';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = useProduct(id); // hook que busca no server

  if (product.isLoading) return <Loading />;
  if (product.isError) return <Error retry={product.refetch} />;

  return (
    <div>
      <h1>{product.data.name}</h1>
      <p>{product.data.description}</p>
      <button onClick={() => navigate(-1)}>Voltar</button>
    </div>
  );
}
```

## Mobile (destino)

- `useParams()` → `useLocalSearchParams()` do Expo Router.
- `navigate(-1)` → `navigation.back()`.
- Rota fina em `src/app/(app)/product/[id].tsx` montando a Screen do módulo.

### `src/app/(app)/product/[id].tsx` (rota fina)

```tsx
import { ProductDetailScreen } from '@/modules/product/screens/ProductDetailScreen';

export default function ProductDetailRoute() {
  return <ProductDetailScreen />;
}
```

### `src/modules/product/screens/ProductDetailScreen/ProductDetailScreen.tsx`

```tsx
import { useLocalSearchParams } from 'expo-router';
import { Button, ErrorState, LoadingState, Text } from '@/shared/design-system';
import { SafeAreaScreen } from '@/shared/components/safe-area';
import { navigation } from '@/shared/navigation';
import { useProduct } from '../../hooks/useProduct';

export function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const product = useProduct(id);

  if (product.isLoading) return <SafeAreaScreen><LoadingState /></SafeAreaScreen>;
  if (product.isError) {
    return <SafeAreaScreen><ErrorState retry={product.refetch} /></SafeAreaScreen>;
  }

  return (
    <SafeAreaScreen className="p-4">
      <Text variant="heading2">{product.data.name}</Text>
      <Text variant="body" className="mt-2 text-gray-600">{product.data.description}</Text>
      <Button variant="secondary" onPress={() => navigation.back()}>
        Voltar
      </Button>
    </SafeAreaScreen>
  );
}
```

> Padrão: `useProduct(id)` é um hook do módulo (`modules/product/hooks/`) que usa
> TanStack Query por cima de um service; a Screen não faz `fetch` e não tem regra
> de negócio. `[id]` é rota dinâmica do Expo Router; o `id` é lido tipado.
