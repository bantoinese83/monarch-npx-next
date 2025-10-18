// Application constants

export const APP_CONFIG = {
  name: 'MyApp',
  version: '1.0.0',
  description: 'A modern Next.js application',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
} as const;

export const API_ENDPOINTS = {
  auth: {
    login: '/api/auth/login',
    signup: '/api/auth/signup',
    logout: '/api/auth/logout',
    refresh: '/api/auth/refresh',
  },
  users: {
    list: '/api/users',
    create: '/api/users',
    get: (id: string) => `/api/users/${id}`,
    update: (id: string) => `/api/users/${id}`,
    delete: (id: string) => `/api/users/${id}`,
  },
  example: '/api/example',
} as const;

export const ROUTES = {
  home: '/',
  about: '/about',
  contact: '/contact',
  auth: {
    login: '/auth/login',
    signup: '/auth/signup',
  },
  dashboard: '/dashboard',
  terms: '/terms',
  privacy: '/privacy',
} as const;

export const STORAGE_KEYS = {
  theme: 'app-theme',
  language: 'app-language',
  user: 'app-user',
  settings: 'app-settings',
} as const;

export const PAGINATION = {
  defaultLimit: 10,
  maxLimit: 100,
  defaultPage: 1,
} as const;

export const VALIDATION = {
  password: {
    minLength: 8,
    maxLength: 128,
  },
  name: {
    minLength: 2,
    maxLength: 50,
  },
  description: {
    maxLength: 500,
  },
} as const;
