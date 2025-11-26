import { create } from "zustand";

interface SettingsState {
  customGoose: boolean;

  setCustomGoose: (value: boolean) => void;
}

export const useSettingsStore = create<SettingsState>((set) => ({
  customGoose: false,

  setCustomGoose: (value) => set({ customGoose: value }),
}));

