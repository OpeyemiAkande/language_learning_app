import AsyncStorage from "@react-native-async-storage/async-storage";
import {createClient} from "@supabase/supabase-js";
import * as aesjs from "aes-js";
import * as SecureStore from "expo-secure-store";
import "react-native-get-random-values";

class LargeSecureStore {
  private async _encrypt(value: string) {
    const encryptionKey = crypto.getRandomValues(new Uint8Array(32));

    const cipher = new aesjs.ModeOfOperation.ctr(
      encryptionKey,
      new aesjs.Counter(1)
    );

    const encryptedBytes = cipher.encrypt(aesjs.utils.utf8.toBytes(value));

    const encryptedHex = aesjs.utils.hex.fromBytes(encryptedBytes);
    const encryptionKeyHex = aesjs.utils.hex.fromBytes(encryptionKey);

    return {
      encryptedHex,
      encryptionKeyHex
    };
  }

  private async _decrypt(key: string, value: string) {
    if (!value) return null;

    const encryptionKeyHex = await SecureStore.getItemAsync(`${key}_key`);

    if (!encryptionKeyHex) return null;

    const cipher = new aesjs.ModeOfOperation.ctr(
      aesjs.utils.hex.toBytes(encryptionKeyHex),
      new aesjs.Counter(1)
    );

    const decryptedBytes = cipher.decrypt(aesjs.utils.hex.toBytes(value));

    return aesjs.utils.utf8.fromBytes(decryptedBytes);
  }

  async getItem(key: string) {
    const encrypted = await AsyncStorage.getItem(key);
    if (!encrypted) {
      return encrypted;
    }
    return await this._decrypt(key, encrypted);
  }

  async removeItem(key: string) {
    await Promise.all([
      AsyncStorage.removeItem(key),
      SecureStore.deleteItemAsync(`${key}_key`)
    ]);
  }

  async setItem(key: string, value: string) {
    const {encryptedHex, encryptionKeyHex} = await this._encrypt(value);

    await Promise.all([
      AsyncStorage.setItem(key, encryptedHex),
      SecureStore.setItemAsync(`${key}_key`, encryptionKeyHex)
    ]);
  }
}

export const supabase = createClient(
  process.env.EXPO_PUBLIC_SUPABASE_URL!,
  process.env.EXPO_PUBLIC_SUPABASE_KEY!,
  {
    auth: {
      storage: new LargeSecureStore(),
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false
    }
  }
);
