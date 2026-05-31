import apiClient from './apiClient';

export const adminService = {
  getDashboard: () => apiClient.get('/admin/dashboard'),
  
  // Generic CRUD helper
  getAll: (resource) => apiClient.get(`/admin/${resource}`),
  getOne: (resource, id) => apiClient.get(`/admin/${resource}/${id}`),
  create: (resource, data) => apiClient.post(`/admin/${resource}`, data),
  update: (resource, id, data) => apiClient.put(`/admin/${resource}/${id}`, data),
  delete: (resource, id) => apiClient.delete(`/admin/${resource}/${id}`),
};
