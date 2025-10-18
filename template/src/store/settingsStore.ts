import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { AppSettings, Theme } from '@/common/types';

interface SettingsState extends AppSettings {
  // Actions
  setTheme: (theme: Theme) => void;
  setLanguage: (language: string) => void;
  setNotifications: (notifications: boolean) => void;
  resetSettings: () => void;
}

const defaultSettings: AppSettings = {
  theme: 'system',
  language: 'en',
  notifications: true,
};

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      ...defaultSettings,

      setTheme: (theme) => set({ theme }),

      setLanguage: (language) => set({ language }),

      setNotifications: (notifications) => set({ notifications }),

      resetSettings: () => set(defaultSettings),
    }),
    {
      name: 'settings-storage',
    }
  )
);
