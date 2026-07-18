import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// Request interceptor — add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle errors
// FIXME: Error handling is inconsistent — sometimes we show a message, sometimes we throw
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token on unauthorized
      localStorage.removeItem('auth_token');
      // TODO: Redirect to login — currently doesn't redirect
      console.warn('Unauthorized — token cleared');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  register: (email: string, password: string, name: string, tenantName?: string) =>
    api.post('/auth/register', { email, password, name, tenantName }),
  refresh: () =>
    api.post('/auth/refresh', {}, {
      headers: { Authorization: `Bearer ${localStorage.getItem('auth_token')}` },
    }),
  me: () =>
    api.get('/auth/me'),
};

// Tenant API
export const tenantApi = {
  get: () => api.get('/tenants'),
  getById: (id: string) => api.get(`/tenants/${id}`),
  update: (id: string, data: any) => api.put(`/tenants/${id}`, data),
  delete: (id: string) => api.delete(`/tenants/${id}`),
};

// User API
export const userApi = {
  list: () => api.get('/users'),
  get: (id: string) => api.get(`/users/${id}`),
  create: (data: any) => api.post('/users', data),
  update: (id: string, data: any) => api.put(`/users/${id}`, data),
  delete: (id: string) => api.delete(`/users/${id}`),
  assignRole: (id: string, roleName: string) =>
    api.put(`/users/${id}/role`, { roleName }),
};

// Role API
export const roleApi = {
  list: () => api.get('/roles'),
  get: (id: string) => api.get(`/roles/${id}`),
  create: (data: any) => api.post('/roles', data),
  update: (id: string, data: any) => api.put(`/roles/${id}`, data),
  delete: (id: string) => api.delete(`/roles/${id}`),
  addPermission: (id: string, name: string) =>
    api.post(`/roles/${id}/permissions`, { name }),
};

// Dashboard API
export const dashboardApi = {
  list: () => api.get('/dashboards'),
  get: (id: string) => api.get(`/dashboards/${id}`),
  create: (data: any) => api.post('/dashboards', data),
  update: (id: string, data: any) => api.put(`/dashboards/${id}`, data),
  delete: (id: string) => api.delete(`/dashboards/${id}`),
};

// Widget API
export const widgetApi = {
  list: (dashboardId: string) => api.get('/widgets', { params: { dashboardId } }),
  get: (id: string) => api.get(`/widgets/${id}`),
  create: (data: any) => api.post('/widgets', data),
  update: (id: string, data: any) => api.put(`/widgets/${id}`, data),
  delete: (id: string) => api.delete(`/widgets/${id}`),
};

// Analytics API
export const analyticsApi = {
  events: (params: any) => api.get('/analytics/events', { params }),
  aggregate: (params: any) => api.get('/analytics/aggregate', { params }),
  summary: () => api.get('/analytics/summary'),
  createEvent: (data: any) => api.post('/analytics/events', data),
  export: (format: string) => api.get('/analytics/export', { params: { format } }),
};

// Settings API
export const settingsApi = {
  get: () => api.get('/settings'),
  update: (data: any) => api.put('/settings', data),
};

// Team API
export const teamApi = {
  list: () => api.get('/team'),
  invite: (email: string, role: string) => api.post('/team/invite', { email, role }),
  remove: (id: string) => api.delete(`/team/${id}`),
  updateRole: (id: string, role: string) => api.put(`/team/${id}/role`, { role }),
};

export default api;
