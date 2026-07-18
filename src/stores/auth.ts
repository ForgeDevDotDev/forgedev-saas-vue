import { defineStore } from 'pinia';
import { authApi } from '@/api';

interface User {
  id: string;
  email: string;
  name: string;
  tenantId: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error: string | null;
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    token: localStorage.getItem('auth_token') || null,
    loading: false,
    error: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    isAdmin: (state) => {
      // TODO: Check actual permissions instead of just role name
      return state.user?.email?.includes('admin') ?? false;
    },
  },

  actions: {
    async login(email: string, password: string) {
      this.loading = true;
      this.error = null;
      try {
        const res = await authApi.login(email, password);
        this.token = res.data.token;
        this.user = res.data.user;
        localStorage.setItem('auth_token', res.data.token);
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Login failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async register(email: string, password: string, name: string, tenantName?: string) {
      this.loading = true;
      this.error = null;
      try {
        const res = await authApi.register(email, password, name, tenantName);
        this.token = res.data.token;
        this.user = res.data.user;
        localStorage.setItem('auth_token', res.data.token);
      } catch (err: any) {
        this.error = err.response?.data?.error || 'Registration failed';
        throw err;
      } finally {
        this.loading = false;
      }
    },

    async fetchMe() {
      try {
        const res = await authApi.me();
        this.user = res.data.data;
      } catch (err) {
        this.logout();
      }
    },

    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('auth_token');
    },
  },
});
