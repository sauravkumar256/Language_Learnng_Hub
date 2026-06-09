const baseURL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const config = {
  apiUrl: baseURL,
  maxFileSize: 10 * 1024 * 1024, // 10MB
  supportedFileTypes: ['application/pdf'],
  jwt: {
    tokenKey: 'token',
    expiresIn: '7d'
  }
};

export const endpoints = {
  auth: {
    register: '/auth/register',
    login: '/auth/login',
    profile: '/auth/profile'
  },
  documents: {
    upload: '/documents/upload',
    list: '/documents',
    get: (id) => `/documents/${id}`,
    update: (id) => `/documents/${id}`,
    delete: (id) => `/documents/${id}`
  },
  chat: {
    message: '/chat/message',
    history: (id) => `/chat/history/${id}`,
    clear: (id) => `/chat/${id}`
  },
  flashcards: {
    generate: '/flashcards/generate',
    list: '/flashcards',
    get: (id) => `/flashcards/${id}`,
    update: (id) => `/flashcards/${id}`,
    delete: (id) => `/flashcards/${id}`
  },
  quizzes: {
    generate: '/quizzes/generate',
    list: '/quizzes',
    get: (id) => `/quizzes/${id}`,
    submit: '/quizzes/submit',
    results: {
      list: '/quizzes/results',
      get: (id) => `/quizzes/results/${id}`
    }
  },
  dashboard: {
    stats: '/dashboard',
    summary: (id) => `/dashboard/summary/${id}`,
    explain: (id) => `/dashboard/explain/${id}`
  }
};
