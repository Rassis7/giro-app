import { memo } from 'react';
import { View } from 'react-native';

import { Text } from '@/shared/design-system';

export interface HistoryItem {
  id: string;
  title: string;
}

interface HistoryRowProps {
  item: HistoryItem;
}

export const HistoryRow = memo(function HistoryRow({ item }: HistoryRowProps) {
  return (
    <View className="border-b border-gray-100 px-4 py-3">
      <Text variant="body" weight="semibold">
        {item.title}
      </Text>
      <Text variant="caption" className="text-gray-500">
        id: {item.id}
      </Text>
    </View>
  );
});
