import apiClient from './apiClient';

export const teacherService = {
  getDashboard: () => apiClient.get('/teacher/dashboard'),
  getStudents: () => apiClient.get('/teacher/students'),
  getClasses: () => apiClient.get('/teacher/classes'),
  getReports: () => apiClient.get('/teacher/reports'),
};
