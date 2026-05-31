import apiClient from './apiClient';

export const studentService = {
  getDashboard: () => apiClient.get('/student/dashboard'),
  getAdventureMap: () => apiClient.get('/student/adventure-map'),
  getWorlds: () => apiClient.get('/student/worlds'),
  getWorld: (id) => apiClient.get(`/student/worlds/${id}`),
  getLevel: (id) => apiClient.get(`/student/levels/${id}`),
  getProfile: () => apiClient.get('/student/profile'),
  updateProfile: (data) => apiClient.put('/student/profile', data)
};
