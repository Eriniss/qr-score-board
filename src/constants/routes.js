// 관리자 해시 (admin의 MD5 해시)
export const ADMIN_HASH = '21232f297a57a5a743894a0e4a801fc3';

// 라우트 경로
export const ROUTES = {
  LOGIN: '/',
  SIGNUP: '/signup',
  MAIN: '/main',
  ADMIN: `/admin/${ADMIN_HASH}`,
  ADMIN_LIST: `/adminList/${ADMIN_HASH}`,
};
