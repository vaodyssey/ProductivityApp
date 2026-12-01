import { MMKV_KEYS } from "../constants/mmkv";
import { get, set } from "../utils/mmkv/index";

export const mmkvNextRefreshDate = (): string | undefined => {
  return get(MMKV_KEYS.NEXT_REFRESH_DATE);
};

export const mmkvSetNextRefreshDate = (date: string): void => {
  set(MMKV_KEYS.NEXT_REFRESH_DATE, date);
};
