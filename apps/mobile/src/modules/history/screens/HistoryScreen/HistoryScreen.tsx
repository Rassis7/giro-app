import { useCallback, useMemo } from 'react';
import type { ListRenderItem } from '@shopify/flash-list';

import { DataList } from '@/shared/components/list';

import { HistoryRow, type HistoryItem } from '../../components/HistoryRow';

const HISTORY_SIZE = 500;

function buildHistory(): HistoryItem[] {
  return Array.from({ length: HISTORY_SIZE }, (_, index) => ({
    id: String(index),
    title: `Item ${index}`,
  }));
}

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
