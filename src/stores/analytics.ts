import { defineStore } from 'pinia';
import { analyticsApi } from '@/api';

interface AnalyticsEvent {
  id: string;
  tenantId: string;
  eventType: string;
  value: number;
  label: string;
  createdAt: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  pages: number;
}

interface AnalyticsState {
  events: AnalyticsEvent[];
  summary: any;
  aggregate: any;
  pagination: Pagination | null;
  loading: boolean;
  error: string | null;
  // FIXME: currentPage is not synced with the URL
  currentPage: number;
}

export const useAnalyticsStore = defineStore('analytics', {
  state: (): AnalyticsState => ({
    events: [],
    summary: null,
    aggregate: null,
    pagination: null,
    loading: false,
    error: null,
    currentPage: 1,
  }),

  getters: {
    totalEvents: (state) => state.pagination?.total || 0,
    totalPages: (state) => state.pagination?.pages || 1,
  },

  actions: {
    async fetchEvents(page = 1, limit = 20, eventType?: string) {
      this.loading = true;
      this.error = null;
      try {
        const params: any = { page, limit };
        if (eventType) params.eventType = eventType;
        
        const res = await analyticsApi.events(params);
        this.events = res.data.data;
        this.pagination = res.data.pagination;
        this.currentPage = page;
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to fetch events';
      } finally {
        this.loading = false;
      }
    },

    async fetchSummary() {
      try {
        const res = await analyticsApi.summary();
        this.summary = res.data.data;
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Failed to fetch summary';
      }
    },

    async fetchAggregate(params: any) {
      this.loading = true;
      try {
        const res = await analyticsApi.aggregate(params);
        this.aggregate = res.data.data;
      } catch (err: any) {
        // FIXME: This error happens a lot with large date ranges
        this.error = err.response?.data?.error || 'Aggregate query failed';
      } finally {
        this.loading = false;
      }
    },

    // BUG: Pagination is broken — changing page doesn't work correctly
    // The page parameter gets stale because currentPage isn't reactive enough
    async nextPage() {
      if (this.pagination && this.currentPage < this.pagination.pages) {
        await this.fetchEvents(this.currentPage + 1);
      }
    },

    async prevPage() {
      if (this.currentPage > 1) {
        await this.fetchEvents(this.currentPage - 1);
      }
    },

    async exportData(format = 'csv') {
      try {
        const res = await analyticsApi.export(format);
        // TODO: Handle blob download for CSV
        return res.data;
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Export failed';
      }
    },
  },
});
