import { defineStore } from 'pinia';

// TODO: Add domain-specific state
export const useMainStore = defineStore('main', {
  state: () => ({
    loading: false,
    error: null as string | null,
  }),
  getters: {
    isLoading: (state) => state.loading,
    hasError: (state) => !!state.error,
  },
  actions: {
    setLoading(val: boolean) {
      this.loading = val;
    },
    setError(msg: string | null) {
      this.error = msg;
    },
  },
});
