import apiClient from './apiClient';

export const gameService = {
  getPracticeGames: () => apiClient.get('/student/practice-games'),
  getGame: (id) => apiClient.get(`/student/games/${id}`),
  submitGame: (id, data) => apiClient.post(`/student/games/${id}/submit`, data),
};
