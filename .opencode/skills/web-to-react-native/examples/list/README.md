# Exemplo Few-Shot — Lista (Web → Mobile)

Converter listas. **Intenção:** dados + renderização de itens. A escolha entre
`ScrollView` e lista virtualizada depende do tamanho/forma dos dados (ADR-0011).

## Web (origem)

```tsx
// web/src/features/history/HistoryList.tsx
export function HistoryList({ items }: { items: HistoryItem[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.id} className="border-b px-4 py-3">
          <h4>{item.title}</h4>
          <span>{item.id}</span>
        </li>
      ))}
    </ul>
  );
}
```

## Case A — Lista pequena e finita (ScrollView / ListScreen)

Use `ListScreen` (`@/shared/components/list`) apenas para conjuntos pequenos
(~10–20 itens, altura < viewport), nunca para dados que crescem.

### `src/modules/history/screens/RecentScreen/RecentScreen.tsx`

```tsx
import { Text } from '@/shared/design-system';
import { ListScreen } from '@/shared/components/list';

export function RecentScreen() {
  const items = [/* conjunto pequeno e finito */];
  return (
    <ListScreen>
      {items.map((item) => (
        <Text key={item.id} variant="body">{item.title}</Text>
      ))}
    </ListScreen>
  );
}
```

## Case B — Lista longa / virtualizada (DataList / FlashList)

Use **`DataList`** (`@/shared/components/list`, wrapper de `FlashList`) para
datasets longos, chats e grandes histórios. **Evite `.map` ingênuo.**

### `src/modules/history/screens/HistoryScreen/HistoryScreen.tsx`

```tsx
import { useCallback, useMemo } from 'react';
import type { ListRenderItem } from '@shopify/flash-list';
import { DataList } from '@/shared/components/list';
import { HistoryRow, type HistoryItem } from '../../components/HistoryRow';

export function HistoryScreen() {
  const items = useMemo(() => buildHistory(), []);

  const keyExtractor = useCallback((item: HistoryItem) => item.id, []);

  const renderItem: ListRenderItem<HistoryItem> = useCallback(
    ({ item }) => <HistoryRow item={item} />,
    [],
  );

  return (
    <DataList
      data={items}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      contentContainerClassName="py-2"
    />
  );
}
```

### `src/modules/history/components/HistoryRow.tsx`

```tsx
import { memo } from 'react';
import { View } from 'react-native';
import { Text } from '@/shared/design-system';

export interface HistoryItem { id: string; title: string; }
interface HistoryRowProps { item: HistoryItem; }

export const HistoryRow = memo(function HistoryRow({ item }: HistoryRowProps) {
  return (
    <View className="border-b border-gray-100 px-4 py-3">
      <Text variant="body" weight="semibold">{item.title}</Text>
      <Text variant="caption" className="text-gray-500">id: {item.id}</Text>
    </View>
  );
});
```

## Regras

- `keyExtractor` com chave **estável** (id do domínio, nunca `index`).
- `renderItem` **memoizado** e item memoizado (`memo`).
- Dados de servidor: paginar com `useInfiniteQuery` (`onEndReached`); nunca carregar tudo no mount.
- Itens pequenos, sem lógica pesada, `numberOfLines` para limitar texto.
- Anti-patterns: `ScrollView` com centenas de itens; `keyExtractor` por índice; listas longas renderizadas integralmente.
