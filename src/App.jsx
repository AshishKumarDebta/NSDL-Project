import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import UserRequest from './pages/UserRequest';
import UserProfile from './pages/UserProfile';
import UserListReport from './pages/UserListReport';
import Functionalities from './pages/Functionalities';
import AuditTrail from './pages/AuditTrail';
import Reports from './pages/Reports';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<Login />} />

        {/* Protected routes — Layout wraps all authenticated pages */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard"             element={<Dashboard />} />
          <Route path="users/requests"        element={<UserRequest />} />
          <Route path="users/requests/:id"    element={<UserProfile />} />
          <Route path="users/list"            element={<UserListReport />} />
          <Route path="users/list/functionalities" element={<Functionalities />} />
          <Route path="audit"                 element={<AuditTrail />} />

          <Route path="reports"               element={<Reports />} />
        </Route>

        {/* Fallback — redirect unknown paths to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
