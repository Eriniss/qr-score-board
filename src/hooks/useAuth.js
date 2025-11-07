import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../services/apiService';
import { ROUTES } from '../constants/routes';

export const useAuth = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // 세션에서 사용자 정보 복원
  useEffect(() => {
    const storedUser = sessionStorage.getItem('user');
    const token = sessionStorage.getItem('token');

    if (storedUser && token) {
      try {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      } catch (error) {
        console.error('세션 데이터 파싱 오류:', error);
        sessionStorage.clear();
      }
    }
    setIsLoading(false);
  }, []);

  // 로그인
  const login = useCallback(async (email, password) => {
    try {
      const data = await authAPI.signIn(email, password);

      sessionStorage.setItem('loginData', JSON.stringify(data));
      sessionStorage.setItem('token', data.token);
      sessionStorage.setItem('user', JSON.stringify(data.user));

      setUser(data.user);
      setIsAuthenticated(true);

      return { success: true, data };
    } catch (error) {
      console.error('로그인 실패:', error);
      return {
        success: false,
        error: error.response?.data?.message || '로그인에 실패했습니다.'
      };
    }
  }, []);

  // 로그아웃
  const logout = useCallback(() => {
    sessionStorage.clear();
    setUser(null);
    setIsAuthenticated(false);
    navigate(ROUTES.LOGIN);
  }, [navigate]);

  // 회원가입
  const signup = useCallback(async (userData) => {
    try {
      await authAPI.signUp(userData);
      return { success: true };
    } catch (error) {
      console.error('회원가입 실패:', error);
      return {
        success: false,
        error: error.response?.data?.message || '회원가입에 실패했습니다.'
      };
    }
  }, []);

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    signup,
  };
};
