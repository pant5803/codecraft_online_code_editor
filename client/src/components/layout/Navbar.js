import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiUser, FiSettings, FiLogOut, FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowUserMenu(false);
  };

  return (
    <nav className="bg-surface-light border-b border-border-color h-16 flex items-center justify-between px-6">
      {/* Logo */}
      <Link to="/editor" className="flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-r from-primary-color to-secondary-color rounded-lg flex items-center justify-center">
          <span className="text-white font-bold text-sm">C</span>
        </div>
        <span className="text-text-primary font-bold text-xl">CodeCraft</span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-6">
        <Link to="/editor" className="text-text-secondary hover:text-text-primary transition-colors">
          Editor
        </Link>
        <Link to="/dashboard" className="text-text-secondary hover:text-text-primary transition-colors">
          Dashboard
        </Link>
        <Link to="/library" className="text-text-secondary hover:text-text-primary transition-colors">
          Library
        </Link>
        <Link to="/public" className="text-text-secondary hover:text-text-primary transition-colors">
          Public
        </Link>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 text-text-secondary hover:text-text-primary transition-colors rounded-lg hover:bg-surface-dark"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
        </button>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 p-2 text-text-secondary hover:text-text-primary transition-colors rounded-lg hover:bg-surface-dark"
          >
            <div className="w-8 h-8 bg-primary-color rounded-full flex items-center justify-center">
              <span className="text-white font-medium text-sm">
                {user?.username?.charAt(0).toUpperCase()}
              </span>
            </div>
            <span className="hidden sm:block font-medium">{user?.username}</span>
          </button>

          {/* User Dropdown */}
          {showUserMenu && (
            <div className="absolute right-0 top-full mt-2 w-48 bg-surface-light border border-border-color rounded-lg shadow-lg z-50">
              <div className="p-3 border-b border-border-color">
                <p className="text-text-primary font-medium">{user?.username}</p>
                <p className="text-text-secondary text-sm">{user?.email}</p>
              </div>
              <div className="p-1">
                <Link
                  to="/profile"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2 px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-surface-dark rounded transition-colors"
                >
                  <FiUser size={16} />
                  Profile
                </Link>
                <Link
                  to="/settings"
                  onClick={() => setShowUserMenu(false)}
                  className="flex items-center gap-2 px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-surface-dark rounded transition-colors"
                >
                  <FiSettings size={16} />
                  Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-surface-dark rounded transition-colors"
                >
                  <FiLogOut size={16} />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setShowMobileMenu(!showMobileMenu)}
          className="md:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          {showMobileMenu ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="absolute top-16 left-0 right-0 bg-surface-light border-b border-border-color md:hidden z-40">
          <div className="p-4 space-y-2">
            <Link
              to="/editor"
              onClick={() => setShowMobileMenu(false)}
              className="block px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-surface-dark rounded transition-colors"
            >
              Editor
            </Link>
            <Link
              to="/dashboard"
              onClick={() => setShowMobileMenu(false)}
              className="block px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-surface-dark rounded transition-colors"
            >
              Dashboard
            </Link>
            <Link
              to="/library"
              onClick={() => setShowMobileMenu(false)}
              className="block px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-surface-dark rounded transition-colors"
            >
              Library
            </Link>
            <Link
              to="/public"
              onClick={() => setShowMobileMenu(false)}
              className="block px-3 py-2 text-text-secondary hover:text-text-primary hover:bg-surface-dark rounded transition-colors"
            >
              Public
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar; 