import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';

const BottomTabNavigation = ({ user = null, notifications = 0, onNavigate = () => {} }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleNavigation = (path) => {
    navigate(path);
    onNavigate(path);
  };

  const getTabItems = () => {
    if (!user) {
      return [
        { label: 'Search', path: '/student-dashboard', icon: 'Search', roles: ['guest'] },
        { label: 'List PG', path: '/pg-owner-dashboard', icon: 'Building', roles: ['guest'] },
        { label: 'Sign In', path: '/user-authentication-login-register', icon: 'User', roles: ['guest'] },
      ];
    }

    if (user?.role === 'student') {
      return [
        { label: 'Dashboard', path: '/student-dashboard', icon: 'LayoutDashboard', roles: ['student'] },
        { label: 'Search', path: '/student-dashboard', icon: 'Search', roles: ['student'] },
        { label: 'Bookings', path: '/student-dashboard', icon: 'Calendar', roles: ['student'] },
        { label: 'Profile', path: '/profile', icon: 'User', roles: ['student'] },
      ];
    }

    if (user?.role === 'owner') {
      return [
        { label: 'Dashboard', path: '/pg-owner-dashboard', icon: 'LayoutDashboard', roles: ['owner'] },
        { label: 'Properties', path: '/pg-owner-dashboard', icon: 'Building', roles: ['owner'] },
        { label: 'Enquiries', path: '/pg-owner-dashboard', icon: 'MessageSquare', roles: ['owner'], badge: notifications },
        { label: 'Profile', path: '/profile', icon: 'User', roles: ['owner'] },
      ];
    }

    return [];
  };

  const tabItems = getTabItems();

  const TabItem = ({ item }) => {
    const isActive = location?.pathname === item?.path;
    
    return (
      <button
        onClick={() => handleNavigation(item?.path)}
        className={`
          relative flex flex-col items-center justify-center py-2 px-1 min-h-[64px] transition-all duration-200
          ${isActive 
            ? 'text-primary' :'text-muted-foreground hover:text-foreground'
          }
        `}
      >
        <div className="relative">
          <Icon name={item?.icon} size={20} />
          {item?.badge && item?.badge > 0 && (
            <span className="absolute -top-2 -right-2 bg-error text-error-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {item?.badge > 9 ? '9+' : item?.badge}
            </span>
          )}
        </div>
        <span className="text-xs font-medium mt-1 leading-tight">{item?.label}</span>
        {isActive && (
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" />
        )}
      </button>
    );
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-t border-border md:hidden">
      <div className="flex items-center justify-around px-2">
        {tabItems?.map((item, index) => (
          <TabItem key={index} item={item} />
        ))}
      </div>
    </nav>
  );
};

export default BottomTabNavigation;