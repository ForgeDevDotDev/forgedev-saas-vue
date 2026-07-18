import { defineStore } from 'pinia';
import { dashboardApi, widgetApi } from '@/api';

interface Dashboard {
  id: string;
  name: string;
  tenantId: string;
  widgets: Widget[];
}

interface Widget {
  id: string;
  dashboardId: string;
  type: string;
  title: string;
  dataSource: string;
  config: string;
  position: number;
  width: number;
  height: number;
}

interface DashboardState {
  dashboards: Dashboard[];
  currentDashboard: Dashboard | null;
  widgets: Widget[];
  loading: boolean;
  error: string | null;
}

export const useDashboardStore = defineStore('dashboard', {
  state: (): DashboardState => ({
    dashboards: [],
    currentDashboard: null,
    widgets: [],
    loading: false,
    error: null,
  }),

  getters: {
    totalDashboards: (state) => state.dashboards.length,
    sortedWidgets: (state) => {
      // Sort widgets by position
      return [...state.widgets].sort((a, b) => a.position - b.position);
    },
  },

  actions: {
    async fetchDashboards() {
      this.loading = true;
      try {
        const res = await dashboardApi.list();
        this.dashboards = res.data.data;
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to fetch dashboards';
      } finally {
        this.loading = false;
      }
    },

    async fetchDashboard(id: string) {
      this.loading = true;
      try {
        const res = await dashboardApi.get(id);
        this.currentDashboard = res.data.data;
        this.widgets = res.data.data.widgets || [];
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to fetch dashboard';
      } finally {
        this.loading = false;
      }
    },

    async createDashboard(name: string) {
      try {
        const res = await dashboardApi.create({ name });
        this.dashboards.push(res.data.data);
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to create dashboard';
      }
    },

    async updateDashboard(id: string, data: any) {
      try {
        const res = await dashboardApi.update(id, data);
        const idx = this.dashboards.findIndex(d => d.id === id);
        if (idx !== -1) {
          this.dashboards[idx] = res.data.data;
        }
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to update dashboard';
      }
    },

    async deleteDashboard(id: string) {
      try {
        await dashboardApi.delete(id);
        this.dashboards = this.dashboards.filter(d => d.id !== id);
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to delete dashboard';
      }
    },

    async fetchWidgets(dashboardId: string) {
      try {
        const res = await widgetApi.list(dashboardId);
        this.widgets = res.data.data;
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to fetch widgets';
      }
    },

    async createWidget(dashboardId: string, data: any) {
      try {
        const res = await widgetApi.create({ ...data, dashboardId });
        this.widgets.push(res.data.data);
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to create widget';
      }
    },

    async updateWidget(id: string, data: any) {
      try {
        const res = await widgetApi.update(id, data);
        const idx = this.widgets.findIndex(w => w.id === id);
        if (idx !== -1) {
          this.widgets[idx] = res.data.data;
        }
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to update widget';
      }
    },

    async deleteWidget(id: string) {
      try {
        await widgetApi.delete(id);
        this.widgets = this.widgets.filter(w => w.id !== id);
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to delete widget';
      }
    },

    // TODO: Implement drag-and-drop reordering
    // FIXME: Currently widgets can only be repositioned manually via update
    async reorderWidget(id: string, newPosition: number) {
      await this.updateWidget(id, { position: newPosition });
    },
  },
});
