import { create } from "zustand";

export interface ConfirmConfig {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void | Promise<void>;
  onCancel?: () => void;
}

interface ConfirmState {
  config: ConfirmConfig | null;
}

export const useConfirmStore = create<ConfirmState>(() => ({
  config: null,
}));

const open = (config: ConfirmConfig) => {
  useConfirmStore.setState({ config });
};

const close = () => {
  useConfirmStore.setState({ config: null });
};

export const confirmActions = {
  open,
  close,
};

// Alias for existing callers (cart.tsx, profile.tsx)
export const confirm = open;
