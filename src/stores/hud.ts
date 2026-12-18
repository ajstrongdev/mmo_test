import { create } from "zustand";

export type Windows = "inventory" | "character" | "bigmap" | "settings";

type windowsState = {
  open: boolean;
  x: number;
  y: number;
  zInd: number;
};

type HUDStore = {
  windows: Record<Windows, windowsState>;
  openWindow: (window: Windows) => void;
  closeWindow: (window: Windows) => void;
  moveWindow: (window: Windows, x: number, y: number) => void;
  focusWindow: (window: Windows) => void;
};

export const useHUDStore = create<HUDStore>((set) => ({
  windows: {
    inventory: { open: false, x: 100, y: 100, zInd: 0 },
    character: { open: false, x: 200, y: 100, zInd: 0 },
    bigmap: { open: false, x: 300, y: 100, zInd: 0 },
    settings: { open: false, x: 400, y: 100, zInd: 0 },
  },
  openWindow: (window) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [window]: { ...state.windows[window], open: true },
      },
    })),
  closeWindow: (window) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [window]: { ...state.windows[window], open: false },
      },
    })),
  moveWindow: (window, x, y) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [window]: { ...state.windows[window], x, y },
      },
    })),
  focusWindow: (window) =>
    set((state) => {
      const maxZInd = Math.max(...Object.values(state.windows).map((w) => w.zInd));
      return {
        windows: {
          ...state.windows,
          [window]: { ...state.windows[window], zInd: maxZInd + 1 },
        },
      };
    }),
}));
