import type { PropsWithChildren } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  type ScrollViewProps,
  View,
} from 'react-native';

import { SafeAreaScreen } from '@/shared/components/safe-area';

export interface KeyboardScreenProps extends ScrollViewProps {
  behavior?: 'padding' | 'height' | 'position';
  keyboardVerticalOffset?: number;
  bottomInset?: boolean;
}

export function KeyboardScreen({
  children,
  behavior,
  keyboardVerticalOffset = 0,
  contentContainerClassName,
  bottomInset = true,
  ...props
}: PropsWithChildren<KeyboardScreenProps>) {
  // iOS: keyboard overlaps the screen, so lift the content with "padding".
  // Android: default adjustResize already resizes the viewport; "height" is
  // usually unnecessary and can cause layout jumps.
  const resolvedBehavior = behavior ?? (Platform.OS === 'ios' ? 'padding' : undefined);

  return (
    <KeyboardAvoidingView
      className="flex-1"
      behavior={resolvedBehavior}
      keyboardVerticalOffset={keyboardVerticalOffset}
    >
      <SafeAreaScreen edges={{ bottom: bottomInset }}>
        <ScrollView
          {...props}
          keyboardShouldPersistTaps="handled"
          contentContainerClassName={contentContainerClassName}
        >
          <View className="gap-4">{children}</View>
        </ScrollView>
      </SafeAreaScreen>
    </KeyboardAvoidingView>
  );
}
