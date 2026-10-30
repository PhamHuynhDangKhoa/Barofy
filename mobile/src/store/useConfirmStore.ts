import { create } from "zustand";

export interface ConfirmConfig {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void | Promise<void>;
  onCancel?: () => void;
}

interface ConfirmStore {
  config: ConfirmConfig | null;
  open: (config: ConfirmConfig) => void;
  close: () => void;
}

export const useConfirmStore = create<ConfirmStore>((set) => ({
  config: null,
  open: (config) => set({ config }),
  close: () => set({ config: null }),
}));

export const confirm = (config: ConfirmConfig) => {
  useConfirmStore.getState().open(config);
};
