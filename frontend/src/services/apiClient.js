import axios from 'axios';
import mockData from './mockData';

const isMock = true; // Set to false when connecting to real backend

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  }
});

if (isMock) {
  const originalAdapter = apiClient.defaults.adapter;
  apiClient.defaults.adapter = async (config) => {
    const delay = 500;
    const url = config.url || '';
    const method = (config.method || 'GET').toUpperCase();

    console.log(`[Mock API] Intercepting: ${method} ${url}`);

    const respond = (data, status = 200) => {
      return new Promise(resolve => setTimeout(() => resolve({
        data, status, statusText: 'OK', headers: {}, config, request: {}
      }), delay));
    };

    try {
      if (url.includes('/login')) {
        let payload = {};
        if (config.data) {
          payload = typeof config.data === 'string' ? JSON.parse(config.data) : config.data;
        }
        const email = payload.email || '';
        let role = 'student';
        let name = 'Alex Student';
        
        if (email.includes('admin')) { role = 'admin'; name = 'Super Admin'; }
        else if (email.includes('teacher')) { role = 'teacher'; name = 'Emma T.'; }

        return respond({ success: true, data: { token: 'mock-token', user: { name, email, role } } });
      }

      if (url.includes('/student/dashboard')) {
        return respond({ success: true, data: mockData.dashboard });
      }

      if (url.includes('/student/adventure-map')) {
        return respond({ success: true, data: { worlds: mockData.worlds } });
      }

      if (url.includes('/student/practice-games')) {
        return respond({ success: true, data: mockData.worlds.map(w => w.levels).flat() });
      }

      if (url.includes('/student/games/')) {
        const gameId = url.split('/').filter(Boolean).pop();
        let gameNode = null;
        
        mockData.worlds.forEach(w => {
          w.levels.forEach(l => {
            if (l.id == gameId) gameNode = l;
          });
        });

        if (gameNode && gameNode.type === 'Coding Mission') {
          const missionId = gameNode.missionId || 1;
          const missionData = mockData.codingMissions.find(m => m.id === missionId) || mockData.codingMissions[0];
          return respond({ success: true, data: { game: gameNode, mission: missionData } });
        }

        return respond({ success: true, data: { game: gameNode || { id: 1, title: 'Sample Game', type: 'Bug Fix Challenge' }, questions: mockData.questions } });
      }
      
      if (url.includes('/teacher/dashboard')) {
        return respond({ success: true, data: mockData.teacherDashboard });
      }
      
      if (url.includes('/admin/dashboard')) {
        return respond({ success: true, data: mockData.adminDashboard });
      }

      // Default Fallback
      return new Promise((resolve, reject) => setTimeout(() => reject({ response: { status: 404, data: { message: "Not Found" } } }), delay));
    } catch (e) {
      console.error(e);
      return new Promise((resolve, reject) => setTimeout(() => reject({ response: { status: 500, data: { message: "Mock Error" } } }), delay));
    }
  };
}

export default apiClient;
