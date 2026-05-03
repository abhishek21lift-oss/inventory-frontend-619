import { create } from 'zustand'

export const useUIStore = create((set) => ({
  sidebarOpen: true,
  darkMode: true,
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
}))
