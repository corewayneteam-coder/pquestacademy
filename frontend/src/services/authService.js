import apiClient from './apiClient';

export const authService = {
  login: (email, password) => apiClient.post('/login', { email, password }),
  register: (data) => apiClient.post('/register', data),
  logout: () => apiClient.post('/logout'),
  me: () => apiClient.get('/me'),
};
