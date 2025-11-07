// API 설정 중앙화
const API_ENDPOINT_PORT = process.env.REACT_APP_API_ENDPOINT_PORT ?? "443";
const API_ENDPOINT_PROTOCOL = process.env.REACT_APP_API_ENDPOINT_PROTOCOL ?? "https";
const API_HOSTNAME = process.env.REACT_APP_API_HOSTNAME ?? window.location.hostname;

export const API_BASE_URL = `${API_ENDPOINT_PROTOCOL}://${API_HOSTNAME}:${API_ENDPOINT_PORT}`;

export const API_ENDPOINTS = {
  // Auth endpoints
  SIGN_IN: '/auth/sign_in',
  SIGN_UP: '/auth/user',
  GET_USER: (userId) => `/auth/user/${userId}`,
  UPDATE_USER: (userId) => `/auth/user/${userId}`,
  GET_USERS: '/auth/users',
};
