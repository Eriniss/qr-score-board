import axios from 'axios';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

// Axios 인스턴스 생성
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터: 토큰 자동 추가
apiClient.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 응답 인터셉터: 에러 처리
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // 인증 실패 시 세션 클리어
      sessionStorage.clear();
      window.location.href = '/';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  // 로그인
  signIn: async (email, password) => {
    const response = await apiClient.post(API_ENDPOINTS.SIGN_IN, {
      email,
      password,
    });
    return response.data;
  },

  // 회원가입
  signUp: async (userData) => {
    const response = await apiClient.post(API_ENDPOINTS.SIGN_UP, {
      ...userData,
      point: 0,
    });
    return response.data;
  },

  // 사용자 정보 조회
  getUser: async (userId) => {
    const response = await apiClient.get(API_ENDPOINTS.GET_USER(userId));
    return response.data;
  },

  // 사용자 정보 업데이트 (포인트 증감)
  updateUser: async (userId, data) => {
    const response = await apiClient.put(API_ENDPOINTS.UPDATE_USER(userId), data);
    return response.data;
  },

  // 전체 사용자 목록 조회
  getUsers: async () => {
    const response = await apiClient.get(API_ENDPOINTS.GET_USERS);
    return response.data;
  },
};

export default apiClient;
