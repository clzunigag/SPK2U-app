'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const Header = ({ userRole = 'patient', isAuthenticated = false, userName = '', notificationCount = 0 }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const getNavigationItems = () => {
    switch (userRole) {
      case 'patient':
        return [
          { label: 'Panel Principal', path: '/user-main-dashboard', icon: 'HomeIcon' },
          { label: 'Mi Perfil', path: '/user-profile-management', icon: 'UserIcon' },
          { label: 'Consulta Médica', path: '/patient-professional-chat', icon: 'ChatBubbleLeftRightIcon', badge: notificationCount > 0 ? notificationCount : null },
        ];
      case 'professional':
        return [
          { label: 'Panel Profesional', path: '/professional-dashboard', icon: 'ChartBarIcon' },
          { label: 'Consultas', path: '/professional-chat-interface', icon: 'ChatBubbleLeftRightIcon', badge: notificationCount > 0 ? notificationCount : null },
          { label: 'Historial Pacientes', path: '/patient-history-management', icon: 'DocumentTextIcon' },
        ];
      case 'admin':
        return [
          { label: 'Panel de Control', path: '/admin-control-panel', icon: 'Cog6ToothIcon' },
          { label: 'Gestión de Contenido', path: '/admin-content-management', icon: 'DocumentDuplicateIcon' },
        ];
      default:
        return [];
    }
  };

  const getAuthItems = () => {
    if (!isAuthenticated) {
      switch (userRole) {
        case 'patient':
          return [
            { label: 'Iniciar Sesión', path: '/user-login', icon: 'ArrowRightOnRectangleIcon' },
            { label: 'Registrarse', path: '/user-registration', icon: 'UserPlusIcon' },
          ];
        case 'professional':
          return [
            { label: 'Acceso Profesional', path: '/professional-login', icon: 'ArrowRightOnRectangleIcon' },
          ];
        case 'admin':
          return [
            { label: 'Acceso Administrador', path: '/administrator-login', icon: 'ShieldCheckIcon' },
          ];
        default:
          return [];
      }
    }
    return [];
  };

  const navigationItems = getNavigationItems();
  const authItems = getAuthItems();

  return (
    <header className="bg-card border-b border-border shadow-card sticky top-0 z-1000">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="HeartIcon" size={24} className="text-primary-foreground" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-heading font-semibold text-foreground">
                  HealthConnect
                </h1>
                <p className="text-xs text-muted-foreground">Portal de Salud</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                href={item?.path}
                className="flex items-center space-x-2 px-3 py-2 rounded-button text-sm font-medium text-foreground hover:text-primary hover:bg-muted transition-colors duration-200"
              >
                <Icon name={item?.icon} size={20} />
                <span>{item?.label}</span>
                {item?.badge && (
                  <span className="bg-error text-error-foreground text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                    {item?.badge}
                  </span>
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth/Profile */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center space-x-2 px-3 py-2 rounded-button text-sm font-medium text-foreground hover:bg-muted transition-colors duration-200"
                >
                  <Icon name="UserCircleIcon" size={24} />
                  <span>{userName || 'Usuario'}</span>
                  <Icon name="ChevronDownIcon" size={16} />
                </button>
                
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-card shadow-modal z-1100">
                    <div className="py-1">
                      <Link
                        href="/user-profile-management"
                        className="block px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-200"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        Mi Perfil
                      </Link>
                      <button
                        className="block w-full text-left px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-200"
                        onClick={() => {
                          setIsProfileOpen(false);
                          // Handle logout
                        }}
                      >
                        Cerrar Sesión
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                {authItems?.map((item) => (
                  <Link
                    key={item?.path}
                    href={item?.path}
                    className="flex items-center space-x-2 px-4 py-2 rounded-button text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200"
                  >
                    <Icon name={item?.icon} size={16} />
                    <span>{item?.label}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-button text-foreground hover:bg-muted transition-colors duration-200"
            >
              <Icon name={isMenuOpen ? "XMarkIcon" : "Bars3Icon"} size={24} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-card">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigationItems?.map((item) => (
                <Link
                  key={item?.path}
                  href={item?.path}
                  className="flex items-center justify-between px-3 py-2 rounded-button text-base font-medium text-foreground hover:text-primary hover:bg-muted transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <div className="flex items-center space-x-3">
                    <Icon name={item?.icon} size={20} />
                    <span>{item?.label}</span>
                  </div>
                  {item?.badge && (
                    <span className="bg-error text-error-foreground text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                      {item?.badge}
                    </span>
                  )}
                </Link>
              ))}
              
              {isAuthenticated ? (
                <div className="border-t border-border pt-2 mt-2">
                  <div className="px-3 py-2 text-sm text-muted-foreground">
                    {userName || 'Usuario'}
                  </div>
                  <Link
                    href="/user-profile-management"
                    className="flex items-center space-x-3 px-3 py-2 rounded-button text-base font-medium text-foreground hover:text-primary hover:bg-muted transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon name="UserIcon" size={20} />
                    <span>Mi Perfil</span>
                  </Link>
                  <button
                    className="flex items-center space-x-3 px-3 py-2 rounded-button text-base font-medium text-foreground hover:text-primary hover:bg-muted transition-colors duration-200 w-full text-left"
                    onClick={() => {
                      setIsMenuOpen(false);
                      // Handle logout
                    }}
                  >
                    <Icon name="ArrowRightOnRectangleIcon" size={20} />
                    <span>Cerrar Sesión</span>
                  </button>
                </div>
              ) : (
                <div className="border-t border-border pt-2 mt-2">
                  {authItems?.map((item) => (
                    <Link
                      key={item?.path}
                      href={item?.path}
                      className="flex items-center space-x-3 px-3 py-2 rounded-button text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-200 mb-2"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Icon name={item?.icon} size={20} />
                      <span>{item?.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;