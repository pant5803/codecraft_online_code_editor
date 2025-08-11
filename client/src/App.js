import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Editor from './components/editor/Editor';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/dashboard/Dashboard';
import Profile from './components/profile/Profile';
import CodeLibrary from './components/library/CodeLibrary';
import PublicCodes from './components/library/PublicCodes';
import LoadingSpinner from './components/common/LoadingSpinner';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  return isAuthenticated ? children : <Navigate to="/login" />;
};

const PublicRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner />;
  }
  
  return !isAuthenticated ? children : <Navigate to="/editor" />;
};

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="App">
      {isAuthenticated && <Navbar />}
      <div className="flex h-screen">
        {isAuthenticated && <Sidebar />}
        <main className={`flex-1 ${isAuthenticated ? 'ml-64' : ''}`}>
          <Routes>
            <Route path="/" element={
              <PublicRoute>
                <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
                  <div className="text-center text-white">
                    <h1 className="text-6xl font-bold mb-4">CodeCraft</h1>
                    <p className="text-xl mb-8">Your Online Code Editor Platform</p>
                    <div className="space-x-4">
                      <a href="/login" className="btn btn-primary btn-lg">Get Started</a>
                      <a href="/register" className="btn btn-secondary btn-lg">Sign Up</a>
                    </div>
                  </div>
                </div>
              </PublicRoute>
            } />
            
            <Route path="/login" element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } />
            
            <Route path="/register" element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            } />

            <Route path="/editor" element={
              <PrivateRoute>
                <Editor />
              </PrivateRoute>
            } />
            
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            
            <Route path="/profile" element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            } />
            
            <Route path="/library" element={
              <PrivateRoute>
                <CodeLibrary />
              </PrivateRoute>
            } />
            
            <Route path="/public" element={
              <PrivateRoute>
                <PublicCodes />
              </PrivateRoute>
            } />

            <Route path="*" element={<Navigate to={isAuthenticated ? "/editor" : "/"} />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default App; 