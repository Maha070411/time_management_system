import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { initializeData } from './utils/mockData';
import Login from './pages/Login';
import EmployeeDashboard from './pages/EmployeeDashboard';
import ManagerDashboard from './pages/ManagerDashboard';

// Protected Route Wrapper
const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={`/${user.role.toLowerCase()}-dashboard`} replace />;
  }
  return children;
};

function App() {
  useEffect(() => {
    // Initialize mock datastore
    initializeData();
  }, []);

  return (
    <Router>
      <AuthProvider>
        <div className="min-h-screen font-sans bg-gray-50 text-gray-900 flex flex-col">
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route 
              path="/employee-dashboard" 
              element={
                <ProtectedRoute allowedRole="Employee">
                  <EmployeeDashboard />
                </ProtectedRoute>
              } 
            />
            
            <Route 
              path="/manager-dashboard" 
              element={
                <ProtectedRoute allowedRole="Manager">
                  <ManagerDashboard />
                </ProtectedRoute>
              } 
            />
            
            {/* Redirect root to login */}
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
