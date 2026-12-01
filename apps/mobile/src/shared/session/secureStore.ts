import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

export const secureStore = {
  async getItem(key: string): Promise<string | null> {
    if (Platform.OS === 'web') {
      return null;
    }
    return SecureStore.getItemAsync(key);
  },

  async setItem(key: string, value: string): Promise<void> {
    if (Platform.OS === 'web') {
      return;
    }
    await SecureStore.setItemAsync(key, value);
  },

  async deleteItem(key: string): Promise<void> {
    if (Platform.OS === 'web') {
      return;
    }
    await SecureStore.deleteItemAsync(key);
  },
};
