import apiClient from './apiClient';

export const progressService = {
  getProgress: () => apiClient.get('/student/progress'),
  getLeaderboard: () => apiClient.get('/student/leaderboard'),
  getAchievements: () => apiClient.get('/student/achievements'),
  getDailyMissions: () => apiClient.get('/student/daily-missions'),
  claimMission: (id) => apiClient.post(`/student/daily-missions/${id}/claim`),
};
