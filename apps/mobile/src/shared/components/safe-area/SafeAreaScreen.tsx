import type { PropsWithChildren } from 'react';
import { View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { twClassMerge } from '@/shared/design-system';

export interface SafeAreaScreenProps extends ViewProps {
  edges?: {
    top?: boolean;
    bottom?: boolean;
    left?: boolean;
    right?: boolean;
  };
}

export function SafeAreaScreen({
  children,
  edges = { top: true, bottom: true, left: true, right: true },
  style,
  className,
  ...props
}: PropsWithChildren<SafeAreaScreenProps>) {
  const insets = useSafeAreaInsets();

  const padding = {
    paddingTop: edges.top ? insets.top : 0,
    paddingBottom: edges.bottom ? insets.bottom : 0,
    paddingLeft: edges.left ? insets.left : 0,
    paddingRight: edges.right ? insets.right : 0,
  };

  return (
    <View
      {...props}
      className={twClassMerge('flex-1 bg-white', className)}
      style={[padding, style]}
    >
      {children}
    </View>
  );
}
