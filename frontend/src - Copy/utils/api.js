import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const SERVER_URL = API_BASE_URL.replace('/api', '');

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/auth/profile'),
  promoteToAdmin: () => api.post('/auth/promote-to-admin')
};

export const documentAPI = {
  uploadDocument: (formData) => api.post('/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getDocuments: () => api.get('/documents'),
  getDocument: (id) => api.get(`/documents/${id}`),
  updateDocument: (id, data) => api.put(`/documents/${id}`, data),
  deleteDocument: (id) => api.delete(`/documents/${id}`)
};

export const chatAPI = {
  sendMessage: (data) => api.post('/chat/message', data),
  getChatHistory: (documentId) => api.get(`/chat/history/${documentId}`),
  clearChat: (documentId) => api.delete(`/chat/${documentId}`)
};

export const flashcardAPI = {
  generateFlashcards: (data) => api.post('/flashcards/generate', data),
  getFlashcards: () => api.get('/flashcards'),
  getFlashcard: (id) => api.get(`/flashcards/${id}`),
  updateFlashcard: (id, data) => api.put(`/flashcards/${id}`, data),
  deleteFlashcard: (id) => api.delete(`/flashcards/${id}`)
};

export const quizAPI = {
  generateQuiz: (data) => api.post('/quizzes/generate', data),
  generateMultipleQuizzes: (data) => api.post('/quizzes/generate-multiple', data),
  getQuizzes: () => api.get('/quizzes'),
  getQuiz: (id) => api.get(`/quizzes/${id}`),
  submitQuiz: (data) => api.post('/quizzes/submit', data),
  getQuizResults: () => api.get('/quizzes/results'),
  getQuizResult: (id) => api.get(`/quizzes/results/${id}`)
};

export const dashboardAPI = {
  getDashboard: () => api.get('/dashboard'),
  generateSummary: (documentId) => api.get(`/dashboard/summary/${documentId}`),
  explainConcept: (documentId, data) => api.post(`/dashboard/explain/${documentId}`, data)
};

export const adminAPI = {
  getAllUsers: () => api.get('/admin/users'),
  getStatistics: () => api.get('/admin/statistics'),
  updateUserRole: (userId, data) => api.put(`/admin/users/${userId}`, data),
  deleteUser: (userId) => api.delete(`/admin/users/${userId}`),
  getActivityLogs: (limit = 100, page = 1, action = null) => 
    api.get('/admin/activity-logs', { params: { limit, page, action } }),
  getLoginLogoutStats: () => api.get('/admin/activity-logs/stats'),
  clearActivityLogs: (daysOld = 30) => api.post('/admin/activity-logs/clear', { daysOld })
};

export const lessonAPI = {
  getAllLessons: (params = {}) => api.get('/lessons', { params }),
  getLessonsByCategory: (category) => api.get(`/lessons/category/${category}`),
  getLesson: (id) => api.get(`/lessons/${id}`),
  getUserProgress: () => api.get('/lessons/progress/user'),
  getLessonStats: () => api.get('/lessons/progress/stats'),
  updateProgress: (lessonId, data) => api.put(`/lessons/progress/${lessonId}`, data),
  createLesson: (data) => api.post('/lessons', data),
  updateLesson: (id, data) => api.put(`/lessons/${id}`, data),
  deleteLesson: (id) => api.delete(`/lessons/${id}`)
};

export { SERVER_URL };
export default api;
