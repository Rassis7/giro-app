import { ScrollView, type ScrollViewProps } from 'react-native';
import type { ReactNode } from 'react';

import { SafeAreaScreen } from '@/shared/components/safe-area';

export interface ListScreenProps extends ScrollViewProps {
  children: ReactNode;
}

export function ListScreen({ children, contentContainerClassName, ...props }: ListScreenProps) {
  return (
    <SafeAreaScreen className="bg-white">
      <ScrollView
        {...props}
        contentContainerClassName={contentContainerClassName}
        showsVerticalScrollIndicator={false}
      >
        {children}
      </ScrollView>
    </SafeAreaScreen>
  );
}
