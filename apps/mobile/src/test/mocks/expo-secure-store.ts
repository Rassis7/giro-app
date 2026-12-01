export const __backing = new Map<string, string>();

export async function getItemAsync(key: string): Promise<string | null> {
  return __backing.get(key) ?? null;
}

export async function setItemAsync(key: string, value: string): Promise<void> {
  __backing.set(key, value);
}

export async function deleteItemAsync(key: string): Promise<void> {
  __backing.delete(key);
}
