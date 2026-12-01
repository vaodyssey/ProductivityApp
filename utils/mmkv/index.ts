import { createMMKV } from "react-native-mmkv";

export const mmkv = createMMKV();

export const get = (key: string) => mmkv.getString(key);
export const set = (key: string, value: string) => mmkv.set(key, value);
export const remove = (key: string) => mmkv.remove(key);
export const hasKey = (key: string) => mmkv.contains(key);

export default mmkv;
