import { FlashList, type ListRenderItem, type ListRenderItemInfo } from '@shopify/flash-list';
import { useCallback } from 'react';
import type { ReactElement } from 'react';

import { SafeAreaScreen } from '@/shared/components/safe-area';

export interface DataListProps<ItemT> {
  data: ItemT[];
  renderItem: ListRenderItem<ItemT>;
  keyExtractor: (item: ItemT, index: number) => string;
  ListEmptyComponent?: ReactElement | null;
  ListFooterComponent?: ReactElement | null;
  ListHeaderComponent?: ReactElement | null;
  contentContainerClassName?: string;
}

export function DataList<ItemT>({
  data,
  renderItem,
  keyExtractor,
  ListEmptyComponent,
  ListFooterComponent,
  ListHeaderComponent,
  contentContainerClassName,
}: DataListProps<ItemT>) {
  const renderItemInternal = useCallback(
    (info: ListRenderItemInfo<ItemT>) => renderItem(info),
    [renderItem],
  );

  return (
    <SafeAreaScreen className="bg-white">
      <FlashList
        data={data}
        renderItem={renderItemInternal}
        keyExtractor={keyExtractor}
        ListEmptyComponent={ListEmptyComponent}
        ListFooterComponent={ListFooterComponent}
        ListHeaderComponent={ListHeaderComponent}
        showsVerticalScrollIndicator={false}
        contentContainerClassName={contentContainerClassName}
      />
    </SafeAreaScreen>
  );
}
