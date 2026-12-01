import { View } from 'react-native';

import { Button, Text } from '@/shared/design-system';
import { SafeAreaScreen } from '@/shared/components/safe-area';
import { navigation } from '@/shared/navigation';

export function SettingsScreen() {
  return (
    <SafeAreaScreen className="bg-gray-50">
      <View className="gap-4 p-6">
        <Text variant="heading2">Configurações</Text>
        <Text variant="body" className="text-gray-600">
          Rota modal de demonstração apresentada a partir do grupo protegido (app).
        </Text>
        <Button variant="ghost" onPress={() => navigation.back()}>
          Fechar
        </Button>
      </View>
    </SafeAreaScreen>
  );
}
