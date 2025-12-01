'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

const Sidebar = ({ 
  userRole = 'patient', 
  isCollapsed = false, 
  onToggle = () => {}, 
  notificationCount = 0,
  className = '' 
}) => {
  const pathname = usePathname();
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (sectionKey) => {
    setExpandedSections(prev => ({
      ...prev,
      [sectionKey]: !prev?.[sectionKey]
    }));
  };

  const getNavigationSections = () => {
    switch (userRole) {
      case 'patient':
        return [
          {
            title: 'Principal',
            key: 'main',
            items: [
              { label: 'Panel Principal', path: '/user-main-dashboard', icon: 'HomeIcon' },
              { label: 'Mi Perfil', path: '/user-profile-management', icon: 'UserIcon' },
            ]
          },
          {
            title: 'Consultas',
            key: 'consultations',
            items: [
              { 
                label: 'Chat Médico', 
                path: '/patient-professional-chat', 
                icon: 'ChatBubbleLeftRightIcon',
                badge: notificationCount > 0 ? notificationCount : null
              },
            ]
          }
        ];
      case 'professional':
        return [
          {
            title: 'Panel de Control',
            key: 'dashboard',
            items: [
              { label: 'Resumen', path: '/professional-dashboard', icon: 'ChartBarIcon' },
            ]
          },
          {
            title: 'Pacientes',
            key: 'patients',
            items: [
              { 
                label: 'Consultas Activas', 
                path: '/professional-chat-interface', 
                icon: 'ChatBubbleLeftRightIcon',
                badge: notificationCount > 0 ? notificationCount : null
              },
              { label: 'Historial Médico', path: '/patient-history-management', icon: 'DocumentTextIcon' },
            ]
          }
        ];
      case 'admin':
        return [
          {
            title: 'Administración',
            key: 'admin',
            items: [
              { label: 'Panel de Control', path: '/admin-control-panel', icon: 'Cog6ToothIcon' },
              { label: 'Gestión de Contenido', path: '/admin-content-management', icon: 'DocumentDuplicateIcon' },
            ]
          }
        ];
      default:
        return [];
    }
  };

  const navigationSections = getNavigationSections();

  const isActiveRoute = (path) => {
    return pathname === path;
  };

  return (
    <aside 
      className={`
        lg:fixed lg:inset-y-0 lg:left-0 lg:z-1000
        ${isCollapsed ? 'lg:w-16' : 'lg:w-64'}
        bg-card border-r border-border shadow-card
        transition-all duration-300 ease-in-out
        ${className}
      `}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          {!isCollapsed && (
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="HeartIcon" size={20} className="text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-sm font-heading font-semibold text-foreground">
                  HealthConnect
                </h2>
                <p className="text-xs text-muted-foreground capitalize">
                  {userRole === 'admin' ? 'Administrador' : 
                   userRole === 'professional' ? 'Profesional' : 'Paciente'}
                </p>
              </div>
            </div>
          )}
          
          <button
            onClick={onToggle}
            className="p-2 rounded-button text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200"
          >
            <Icon 
              name={isCollapsed ? "ChevronRightIcon" : "ChevronLeftIcon"} 
              size={16} 
            />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-6">
          {navigationSections?.map((section) => (
            <div key={section?.key}>
              {!isCollapsed && (
                <button
                  onClick={() => toggleSection(section?.key)}
                  className="flex items-center justify-between w-full text-left text-xs font-heading font-medium text-muted-foreground uppercase tracking-wide mb-3 hover:text-foreground transition-colors duration-200"
                >
                  <span>{section?.title}</span>
                  <Icon 
                    name={expandedSections?.[section?.key] ? "ChevronUpIcon" : "ChevronDownIcon"} 
                    size={14} 
                  />
                </button>
              )}
              
              <div className={`space-y-1 ${isCollapsed || expandedSections?.[section?.key] !== false ? 'block' : 'hidden'}`}>
                {section?.items?.map((item) => (
                  <Link
                    key={item?.path}
                    href={item?.path}
                    className={`
                      flex items-center space-x-3 px-3 py-2 rounded-button text-sm font-medium transition-colors duration-200
                      ${isActiveRoute(item?.path)
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:text-primary hover:bg-muted'
                      }
                      ${isCollapsed ? 'justify-center' : ''}
                    `}
                    title={isCollapsed ? item?.label : ''}
                  >
                    <Icon name={item?.icon} size={20} />
                    {!isCollapsed && (
                      <>
                        <span className="flex-1">{item?.label}</span>
                        {item?.badge && (
                          <span className="bg-error text-error-foreground text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                            {item?.badge}
                          </span>
                        )}
                      </>
                    )}
                    {isCollapsed && item?.badge && (
                      <span className="absolute top-1 right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {item?.badge > 9 ? '9+' : item?.badge}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-border">
          {!isCollapsed ? (
            <div className="text-xs text-muted-foreground text-center">
              <p>© 2025 HealthConnect</p>
              <p>Portal Médico Seguro</p>
            </div>
          ) : (
            <div className="flex justify-center">
              <Icon name="HeartIcon" size={16} className="text-muted-foreground" />
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;