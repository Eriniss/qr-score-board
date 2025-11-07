import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ROUTES } from './constants/routes';

import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { UserQRCodePage } from './pages/MainPage';
import { AdminPage } from './pages/AdminPage';
import { AdminListPage } from './pages/AdminListPage';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.LOGIN} element={<LoginPage />} />
        <Route path={ROUTES.SIGNUP} element={<SignupPage />} />
        <Route path={ROUTES.MAIN} element={<UserQRCodePage />} />
        <Route path={ROUTES.ADMIN} element={<AdminPage />} />
        <Route path={ROUTES.ADMIN_LIST} element={<AdminListPage />} />
      </Routes>
    </Router>
  );
};

export default App;
