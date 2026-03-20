import { createMMKV } from 'react-native-mmkv';

// react-native-mmkv v4 uses `createMMKV()` (not `new MMKV()`).
export const storage = createMMKV();

export const setItem = (key: string, value: unknown) => {
  storage.set(key, JSON.stringify(value));
};

export const getItem = <T,>(key: string): T | null => {
  const value = storage.getString(key);
  if (!value) return null;

  try {
    return JSON.parse(value) as T;
  } catch {
    return null;
  }
};

export const removeItem = (key: string) => {
  storage.remove(key);
};
