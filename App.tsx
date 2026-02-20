
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './components/Layout/DashboardLayout';
import RTDashboard from './pages/rt/RTDashboard';
import CreateLetter from './pages/rt/CreateLetter';
import RWDashboard from './pages/rw/RWDashboard';
import OperatorDashboard from './pages/operator/OperatorDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminRWManager from './pages/admin/RWManager';
import AdminRTManager from './pages/admin/RTManager';
import AdminUserManager from './pages/admin/UserManager';
import AllLetters from './pages/admin/AllLetters';
import { User, Role } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  if (loading) return <div className="h-screen flex items-center justify-center font-semibold text-slate-500">Memuat Sistem...</div>;

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/" replace /> : <LoginPage onLogin={handleLogin} />} 
        />
        
        <Route 
          path="/" 
          element={user ? <DashboardLayout user={user} onLogout={handleLogout} /> : <Navigate to="/login" replace />}
        >
          {/* RT ROUTES */}
          {user?.role === Role.RT && (
            <>
              <Route index element={<RTDashboard user={user} />} />
              <Route path="rt/create" element={<CreateLetter user={user} />} />
            </>
          )}

          {/* RW ROUTES */}
          {user?.role === Role.RW && (
            <>
              <Route index element={<RWDashboard user={user} />} />
            </>
          )}

          {/* OPERATOR ROUTES */}
          {user?.role === Role.OPERATOR && (
            <>
              <Route index element={<OperatorDashboard />} />
              <Route path="operator/verified" element={<OperatorDashboard />} />
            </>
          )}

          {/* ADMIN ROUTES */}
          {user?.role === Role.ADMIN && (
            <>
              <Route index element={<AdminDashboard />} />
              <Route path="admin/rw" element={<AdminRWManager />} />
              <Route path="admin/rt" element={<AdminRTManager />} />
              <Route path="admin/users" element={<AdminUserManager />} />
              <Route path="admin/letters" element={<AllLetters />} />
            </>
          )}
          
          {/* Catch-all for logged in users to avoid blank page if typing wrong URL */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
