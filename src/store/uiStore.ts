import { create } from 'zustand';
import type { TaskStatus } from '../types';

export type FilterValue = 'all' | TaskStatus;

interface UIState {
  theme: 'light' | 'dark';
  activeFilter: FilterValue;
  openMenuId: string | null;
}

interface UIActions {
  toggleTheme: () => void;
  setActiveFilter: (filter: FilterValue) => void;
  setOpenMenuId: (id: string | null) => void;
}

export const useUIStore = create<UIState & UIActions>((set) => ({
  theme: 'light',
  activeFilter: 'all',
  openMenuId: null,

  toggleTheme: () =>
    set((state) => ({
      theme: state.theme === 'light' ? 'dark' : 'light',
    })),

  setActiveFilter: (filter) => set({ activeFilter: filter }),

  setOpenMenuId: (id) => set({ openMenuId: id }),
}));
