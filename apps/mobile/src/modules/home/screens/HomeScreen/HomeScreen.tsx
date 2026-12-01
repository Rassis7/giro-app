import { View } from 'react-native';

import { Button, Text } from '@/shared/design-system';
import { SafeAreaScreen } from '@/shared/components/safe-area';
import { navigation } from '@/shared/navigation';

export function HomeScreen() {
  return (
    <SafeAreaScreen className="bg-white">
      <View className="flex-1 items-center justify-center gap-4 px-6">
        <Text variant="heading1">Home</Text>
        <Text variant="body" className="text-gray-600">
          Grupo protegido (app) montado via Expo Router
        </Text>
        <Button onPress={() => navigation.present('/settings')}>
          Abrir Configurações (modal)
        </Button>
        <Button variant="ghost" onPress={() => navigation.push('/history')}>
          Ver lista virtualizada (FlashList)
        </Button>
      </View>
    </SafeAreaScreen>
  );
}
