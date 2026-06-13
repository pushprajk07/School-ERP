import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import StudentDashboard from './pages/student/StudentDashboard';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import ParentDashboard from './pages/parent/ParentDashboard';
import AccountantDashboard from './pages/accountant/AccountantDashboard';
import LibrarianDashboard from './pages/librarian/LibrarianDashboard';

// Route Guard for authenticated portals (Student/Teacher/Admin/Parent/Accountant/Librarian dashboards)
const PrivateRoute = ({ children, allowedRole }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div style={{
        background: '#090d16',
        color: '#f8fafc',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.25rem',
        fontWeight: 600
      }}>
        Loading Secure Session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    // Better UX: Redirect authenticated users to their actual portal if role mismatches
    if (user.role === 'student') {
      return <Navigate to="/student/dashboard" replace />;
    } else if (user.role === 'teacher') {
      return <Navigate to="/teacher/dashboard" replace />;
    } else if (user.role === 'admin') {
      return <Navigate to="/admin/dashboard" replace />;
    } else if (user.role === 'parent') {
      return <Navigate to="/parent/dashboard" replace />;
    } else if (user.role === 'accountant') {
      return <Navigate to="/accountant/dashboard" replace />;
    } else if (user.role === 'librarian') {
      return <Navigate to="/librarian/dashboard" replace />;
    }
    return <Navigate to="/" replace />;
  }

  return children;
};

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />

          {/* Secure portals */}
          <Route 
            path="/student/dashboard" 
            element={
              <PrivateRoute allowedRole="student">
                <StudentDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/teacher/dashboard" 
            element={
              <PrivateRoute allowedRole="teacher">
                <TeacherDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/admin/dashboard" 
            element={
              <PrivateRoute allowedRole="admin">
                <AdminDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/parent/dashboard" 
            element={
              <PrivateRoute allowedRole="parent">
                <ParentDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/accountant/dashboard" 
            element={
              <PrivateRoute allowedRole="accountant">
                <AccountantDashboard />
              </PrivateRoute>
            } 
          />
          <Route 
            path="/librarian/dashboard" 
            element={
              <PrivateRoute allowedRole="librarian">
                <LibrarianDashboard />
              </PrivateRoute>
            } 
          />

          {/* Default redirect fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
