import { create } from 'zustand';

interface UIState {
  sidebarCollapsed: boolean;
  selectedWorkspaceId: string | null;
  commandPaletteOpen: boolean;

  // Actions
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  setSelectedWorkspaceId: (id: string | null) => void;
  setCommandPaletteOpen: (open: boolean) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  selectedWorkspaceId: null,
  commandPaletteOpen: false,

  toggleSidebar: () =>
    set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
  setSelectedWorkspaceId: (id) => set({ selectedWorkspaceId: id }),
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
}));
