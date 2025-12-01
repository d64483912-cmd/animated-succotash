import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type ModalType = 'dosing' | 'growth' | 'differential' | 'guidelines' | null;

interface UIState {
  theme: 'light' | 'dark';
  sidebarOpen: boolean;
  activeModal: ModalType;
  
  // Actions
  toggleTheme: () => void;
  setTheme: (theme: 'light' | 'dark') => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  openModal: (modal: ModalType) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      theme: 'light',
      sidebarOpen: true,
      activeModal: null,
      
      toggleTheme: () =>
        set((state) => {
          const newTheme = state.theme === 'light' ? 'dark' : 'light';
          // Update document class for Tailwind dark mode
          if (typeof document !== 'undefined') {
            document.documentElement.classList.toggle('dark', newTheme === 'dark');
          }
          return { theme: newTheme };
        }),
      
      setTheme: (theme) => {
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', theme === 'dark');
        }
        set({ theme });
      },
      
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      
      openModal: (modal) => set({ activeModal: modal }),
      
      closeModal: () => set({ activeModal: null }),
    }),
    {
      name: 'pediatric-ui-storage',
      version: 1,
      onRehydrateStorage: () => (state) => {
        // Apply theme on hydration
        if (state && typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark', state.theme === 'dark');
        }
      },
    }
  )
);
