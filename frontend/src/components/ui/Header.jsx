import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ user = null, notifications = 0, onNavigate = () => {} }) => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event?.target?.closest('.profile-dropdown') && !event?.target?.closest('.profile-trigger')) {
        setIsProfileOpen(false);
      }
      if (!event?.target?.closest('.mobile-menu') && !event?.target?.closest('.mobile-menu-trigger')) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    onNavigate(path);
    setIsMobileMenuOpen(false);
  };

  const getNavigationItems = () => {
    if (!user) {
      return [
        { label: 'Find PGs', path: '/student-dashboard', icon: 'Search', roles: ['guest'] },
        { label: 'List Property', path: '/pg-owner-dashboard', icon: 'Building', roles: ['guest'] },
      ];
    }

    if (user?.role === 'student') {
      return [
        { label: 'Dashboard', path: '/student-dashboard', icon: 'LayoutDashboard', roles: ['student'] },
        { label: 'Find PGs', path: '/student-dashboard', icon: 'Search', roles: ['student'] },
        { label: 'My Bookings', path: '/student-dashboard', icon: 'Calendar', roles: ['student'] },
        { label: 'Favorites', path: '/student-dashboard', icon: 'Heart', roles: ['student'] },
      ];
    }

    if (user?.role === 'owner') {
      return [
        { label: 'Dashboard', path: '/pg-owner-dashboard', icon: 'LayoutDashboard', roles: ['owner'] },
        { label: 'My Properties', path: '/pg-owner-dashboard', icon: 'Building', roles: ['owner'] },
        { label: 'Enquiries', path: '/pg-owner-dashboard', icon: 'MessageSquare', roles: ['owner'], badge: notifications },
        { label: 'Analytics', path: '/pg-owner-dashboard', icon: 'BarChart3', roles: ['owner'] },
      ];
    }

    return [];
  };

  const navigationItems = getNavigationItems();
  const primaryItems = navigationItems?.slice(0, 4);
  const secondaryItems = navigationItems?.slice(4);

  const Logo = () => (
    <div className="flex items-center space-x-2">
      <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
        <Icon name="Home" size={20} color="white" />
      </div>
      <span className="text-xl font-semibold text-foreground">PG Finder</span>
    </div>
  );

  const NavItem = ({ item, isMobile = false }) => {
    const isActive = location?.pathname === item?.path;
    
    return (
      <button
        onClick={() => handleNavigation(item?.path)}
        className={`
          relative flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
          ${isActive 
            ? 'bg-primary text-primary-foreground shadow-sm' 
            : 'text-muted-foreground hover:text-foreground hover:bg-muted'
          }
          ${isMobile ? 'w-full justify-start' : ''}
        `}
      >
        <Icon name={item?.icon} size={18} />
        <span>{item?.label}</span>
        {item?.badge && item?.badge > 0 && (
          <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {item?.badge > 99 ? '99+' : item?.badge}
          </span>
        )}
      </button>
    );
  };

  const ProfileDropdown = () => (
    <div className="relative">
      <button
        onClick={() => setIsProfileOpen(!isProfileOpen)}
        className="profile-trigger flex items-center space-x-2 p-2 rounded-lg hover:bg-muted transition-colors duration-200"
      >
        {user ? (
          <>
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-primary-foreground">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
              </span>
            </div>
            <Icon name="ChevronDown" size={16} className="text-muted-foreground" />
          </>
        ) : (
          <Icon name="User" size={20} className="text-muted-foreground" />
        )}
      </button>

      {isProfileOpen && (
        <div className="profile-dropdown absolute right-0 top-full mt-2 w-56 bg-popover border border-border rounded-lg shadow-lg z-50 animate-scale-in">
          <div className="p-2">
            {user ? (
              <>
                <div className="px-3 py-2 border-b border-border">
                  <p className="text-sm font-medium text-foreground">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                  <p className="text-xs text-muted-foreground capitalize">{user?.role}</p>
                </div>
                <button
                  onClick={() => handleNavigation('/profile')}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-colors"
                >
                  <Icon name="User" size={16} />
                  <span>Profile Settings</span>
                </button>
                <button
                  onClick={() => handleNavigation('/help')}
                  className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-foreground hover:bg-muted rounded-md transition-colors"
                >
                  <Icon name="HelpCircle" size={16} />
                  <span>Help & Support</span>
                </button>
                <div className="border-t border-border mt-2 pt-2">
                  <button
                    onClick={() => {
                      // Handle logout
                      setIsProfileOpen(false);
                    }}
                    className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-error hover:bg-muted rounded-md transition-colors"
                  >
                    <Icon name="LogOut" size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  onClick={() => handleNavigation('/user-authentication-login-register')}
                  className="w-full justify-start mb-1"
                >
                  <Icon name="LogIn" size={16} className="mr-2" />
                  Sign In
                </Button>
                <Button
                  variant="default"
                  onClick={() => handleNavigation('/user-authentication-login-register')}
                  className="w-full justify-start"
                >
                  <Icon name="UserPlus" size={16} className="mr-2" />
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {primaryItems?.map((item, index) => (
              <NavItem key={index} item={item} />
            ))}
            
            {secondaryItems?.length > 0 && (
              <div className="relative">
                <button
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                  className="mobile-menu-trigger flex items-center space-x-1 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200"
                >
                  <span>More</span>
                  <Icon name="ChevronDown" size={16} />
                </button>
                
                {isMobileMenuOpen && (
                  <div className="mobile-menu absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg shadow-lg z-50 animate-scale-in">
                    <div className="p-2">
                      {secondaryItems?.map((item, index) => (
                        <NavItem key={index} item={item} isMobile />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </nav>

          {/* Profile Dropdown */}
          <div className="flex items-center">
            <ProfileDropdown />
            
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="mobile-menu-trigger md:hidden ml-2 p-2 rounded-lg hover:bg-muted transition-colors duration-200"
            >
              <Icon name={isMobileMenuOpen ? "X" : "Menu"} size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="mobile-menu md:hidden border-t border-border bg-background">
            <div className="px-2 py-3 space-y-1">
              {navigationItems?.map((item, index) => (
                <NavItem key={index} item={item} isMobile />
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;