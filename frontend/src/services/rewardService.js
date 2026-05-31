import apiClient from './apiClient';

export const rewardService = {
  getRewards: () => apiClient.get('/student/rewards'),
  unlockReward: (id) => apiClient.post(`/student/rewards/${id}/unlock`),
};
