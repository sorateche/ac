
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import UserView from './components/UserView';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import { useAppContext } from './contexts/AppContext';

const App: React.FC = () => {
  const { isAdminAuthenticated } = useAppContext();

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<UserView />} />
        <Route path="/admin" element={isAdminAuthenticated ? <Navigate to="/admin/dashboard" /> : <AdminLogin />} />
        <Route path="/admin/dashboard" element={isAdminAuthenticated ? <AdminDashboard /> : <Navigate to="/admin" />} />
      </Routes>
    </HashRouter>
  );
};

export default App;
