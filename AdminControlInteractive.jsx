'use client';

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import StatsCard from './StatsCard';
import AgeDistributionChart from './AgeDistributionChart';
import GenderDistributionChart from './GenderDistributionChart';
import InterestsAnalysisChart from './InterestsAnalysisChart';
import ActivityFeed from './ActivityFeed';
import QuickActions from './QuickActions';
import SystemHealth from './SystemHealth';
import ExportControls from './ExportControls';

const AdminControlInteractive = ({ initialData }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('es');

  useEffect(() => {
    try {
      const savedLanguage = localStorage.getItem('selectedLanguage');
      if (savedLanguage) {
        setCurrentLanguage(savedLanguage);
      }
    } catch (error) {
      console.error('Error loading language preference:', error);
    }
  }, []);

  const handleSidebarToggle = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const handleExportData = async (exportOptions) => {
    try {
      console.log('Exporting data with options:', exportOptions);
      // Mock export functionality
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert(`Datos exportados en formato ${exportOptions?.format?.toUpperCase()}`);
    } catch (error) {
      console.error('Export error:', error);
      alert('Error al exportar los datos');
    }
  };

  const handleQuickAction = (actionType) => {
    switch (actionType) {
      case 'backup': alert('Iniciando respaldo del sistema...');
        break;
      case 'maintenance': alert('Modo de mantenimiento activado');
        break;
      case 'notifications':
        alert('Enviando notificaciones masivas...');
        break;
      default:
        console.log('Unknown action:', actionType);
    }
  };

  const quickActions = [
    {
      id: 1,
      title: 'Gestión de Contenido',
      description: 'Publicar y editar contenido',
      icon: 'DocumentDuplicateIcon',
      color: 'bg-primary text-primary-foreground',
      href: '/admin-content-management'
    },
    {
      id: 2,
      title: 'Respaldo del Sistema',
      description: 'Crear respaldo completo',
      icon: 'CloudArrowUpIcon',
      color: 'bg-success text-success-foreground',
      onClick: () => handleQuickAction('backup')
    },
    {
      id: 3,
      title: 'Modo Mantenimiento',
      description: 'Activar mantenimiento',
      icon: 'WrenchScrewdriverIcon',
      color: 'bg-warning text-warning-foreground',
      onClick: () => handleQuickAction('maintenance')
    },
    {
      id: 4,
      title: 'Notificaciones',
      description: 'Enviar comunicados',
      icon: 'BellIcon',
      color: 'bg-accent text-accent-foreground',
      onClick: () => handleQuickAction('notifications')
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header 
        userRole="admin" 
        isAuthenticated={true} 
        userName="Administrador" 
      />
      <div className="flex">
        <Sidebar 
          userRole="admin"
          isCollapsed={sidebarCollapsed}
          onToggle={handleSidebarToggle}
        />
        
        <main className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
          <div className="p-6 space-y-6">
            {/* Header Section */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h1 className="text-2xl font-heading font-bold text-foreground">
                  Panel de Control Administrativo
                </h1>
                <p className="text-muted-foreground mt-1">
                  Monitoreo y gestión de la plataforma HealthConnect
                </p>
              </div>
              <div className="mt-4 lg:mt-0 text-sm text-muted-foreground">
                Última actualización: {new Date()?.toLocaleString('es-ES')}
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatsCard
                title="Usuarios Totales"
                value={initialData?.stats?.totalUsers}
                change="+12%"
                changeType="increase"
                icon="UsersIcon"
                color="primary"
              />
              <StatsCard
                title="Profesionales Activos"
                value={initialData?.stats?.activeProfessionals}
                change="+8%"
                changeType="increase"
                icon="UserGroupIcon"
                color="success"
              />
              <StatsCard
                title="Mensajes Hoy"
                value={initialData?.stats?.todayMessages}
                change="+25%"
                changeType="increase"
                icon="ChatBubbleLeftRightIcon"
                color="warning"
              />
              <StatsCard
                title="Tiempo Respuesta Promedio"
                value={initialData?.stats?.avgResponseTime}
                change="-15%"
                changeType="decrease"
                icon="ClockIcon"
                color="error"
              />
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AgeDistributionChart data={initialData?.ageDistribution} />
              <GenderDistributionChart data={initialData?.genderDistribution} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <InterestsAnalysisChart data={initialData?.interestsAnalysis} />
              <ActivityFeed activities={initialData?.recentActivities} />
            </div>

            {/* Management Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <QuickActions actions={quickActions} />
              <SystemHealth metrics={initialData?.systemHealth} />
              <ExportControls onExport={handleExportData} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

AdminControlInteractive.propTypes = {
  initialData: PropTypes?.shape({
    stats: PropTypes?.shape({
      totalUsers: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired,
      activeProfessionals: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired,
      todayMessages: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired,
      avgResponseTime: PropTypes?.string?.isRequired
    })?.isRequired,
    ageDistribution: PropTypes?.array?.isRequired,
    genderDistribution: PropTypes?.array?.isRequired,
    interestsAnalysis: PropTypes?.array?.isRequired,
    recentActivities: PropTypes?.array?.isRequired,
    systemHealth: PropTypes?.array?.isRequired
  })?.isRequired
};

export default AdminControlInteractive;