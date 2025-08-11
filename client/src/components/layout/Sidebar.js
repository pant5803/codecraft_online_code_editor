import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FiCode, 
  FiHome, 
  FiBook, 
  FiGlobe, 
  FiUser, 
  FiPlus,
  FiFolder,
  FiStar,
  FiClock
} from 'react-icons/fi';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    {
      path: '/editor',
      icon: <FiCode size={20} />,
      label: 'Editor',
      description: 'Write and run code'
    },
    {
      path: '/dashboard',
      icon: <FiHome size={20} />,
      label: 'Dashboard',
      description: 'Overview and stats'
    },
    {
      path: '/library',
      icon: <FiBook size={20} />,
      label: 'My Library',
      description: 'Your saved code'
    },
    {
      path: '/public',
      icon: <FiGlobe size={20} />,
      label: 'Public Code',
      description: 'Explore shared code'
    },
    {
      path: '/profile',
      icon: <FiUser size={20} />,
      label: 'Profile',
      description: 'Account settings'
    }
  ];

  const quickActions = [
    {
      icon: <FiPlus size={16} />,
      label: 'New Snippet',
      action: () => window.open('/editor', '_blank')
    },
    {
      icon: <FiFolder size={16} />,
      label: 'Create Folder',
      action: () => console.log('Create folder')
    },
    {
      icon: <FiStar size={16} />,
      label: 'Favorites',
      action: () => console.log('Show favorites')
    },
    {
      icon: <FiClock size={16} />,
      label: 'Recent',
      action: () => console.log('Show recent')
    }
  ];

  return (
    <div className="w-64 bg-surface-light border-r border-border-color h-screen flex flex-col">
      {/* Quick Actions */}
      <div className="p-4 border-b border-border-color">
        <h3 className="text-text-primary font-medium mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-2">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={action.action}
              className="flex flex-col items-center gap-1 p-3 text-text-secondary hover:text-text-primary hover:bg-surface-dark rounded-lg transition-colors"
            >
              {action.icon}
              <span className="text-xs">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4">
        <h3 className="text-text-primary font-medium mb-3">Navigation</h3>
        <ul className="space-y-1">
          {menuItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                  location.pathname === item.path
                    ? 'bg-primary-color text-white'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-dark'
                }`}
              >
                {item.icon}
                <div className="flex-1">
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs opacity-75">{item.description}</div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border-color">
        <div className="text-center text-text-secondary text-sm">
          <p>CodeCraft v1.0.0</p>
          <p className="mt-1">Built with ❤️</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar; 