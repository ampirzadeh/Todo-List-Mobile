import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const isWeb = Platform.OS === "web";

const Storage = {
  getItem(key: string): string | null {
    return isWeb ? localStorage.getItem(key) : SecureStore.getItem(key);
  },

  setItem(key: string, value: string): any {
    return isWeb
      ? localStorage.setItem(key, value)
      : SecureStore.setItem(key, value);
  },

  removeItem(key: string) {
    if (isWeb) localStorage.removeItem(key)
    else SecureStore.deleteItemAsync(key).then(() => {})
  }
};

export default Storage
