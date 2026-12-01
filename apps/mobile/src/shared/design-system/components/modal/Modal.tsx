import type { ReactNode } from 'react';
import {
  KeyboardAvoidingView,
  Modal as RNModal,
  Platform,
  Pressable,
  Text,
  View,
} from 'react-native';

export interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export function Modal({ visible, onClose, title, children }: ModalProps) {
  return (
    <RNModal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View className="flex-1 bg-black/50">
        <Pressable
          className="absolute inset-0"
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Fechar"
        />
        <KeyboardAvoidingView
          className="flex-1 items-center justify-center p-6"
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <View className="w-full max-w-md rounded-2xl bg-white p-4">
            {title ? (
              <Text className="mb-4 text-lg font-semibold text-gray-900">{title}</Text>
            ) : null}
            {children}
          </View>
        </KeyboardAvoidingView>
      </View>
    </RNModal>
  );
}
