import { defineStore } from 'pinia';
import { settingsApi } from '@/api';

interface Settings {
  id: string;
  tenantId: string;
  theme: string;
  language: string;
  timezone: string;
  notificationsEnabled: boolean;
  exportFormat: string;
  retentionDays: number;
}

interface SettingsState {
  settings: Settings | null;
  loading: boolean;
  error: string | null;
}

export const useSettingsStore = defineStore('settings', {
  state: (): SettingsState => ({
    settings: null,
    loading: false,
    error: null,
  }),

  actions: {
    async fetchSettings() {
      this.loading = true;
      try {
        const res = await settingsApi.get();
        this.settings = res.data.data;
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to fetch settings';
      } finally {
        this.loading = false;
      }
    },

    async updateSettings(data: Partial<Settings>) {
      this.loading = true;
      try {
        const res = await settingsApi.update(data);
        this.settings = res.data.data;
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to update settings';
        throw err;
      } finally {
        this.loading = false;
      }
    },
  },
});
