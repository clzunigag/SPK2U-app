'use client';

import React, { useState } from 'react';
import AdminLoginForm from './AdminLoginForm';
import SecurityFeatures from './SecurityFeatures';
import ComplianceBadges from './ComplianceBadges';
import TechnicalSupport from './TechnicalSupport';
import PropTypes from 'prop-types';

const AdminLoginInteractive = ({ initialData }) => {
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [sessionTimeout, setSessionTimeout] = useState(null);

  const handleLoginSubmit = (formData) => {
    setLoginAttempts(prev => prev + 1);
    
    // Set session timeout warning for successful logins
    if (formData?.email && formData?.password) {
      setSessionTimeout(new Date(Date.now() + 30 * 60 * 1000)); // 30 minutes
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Side - Login Form */}
        <div className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
          <div className="w-full max-w-md space-y-8">
            {/* Header */}
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center mx-auto mb-6">
                <div className="text-primary-foreground text-2xl font-bold">HC</div>
              </div>
              <h1 className="text-3xl font-bold text-foreground">
                Acceso Administrativo
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                Portal de administración HealthConnect
              </p>
              <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">
                Sistema Seguro • Acceso Restringido
              </div>
            </div>

            {/* Login Form */}
            <AdminLoginForm onSubmit={handleLoginSubmit} />

            {/* Session Info */}
            {sessionTimeout && (
              <div className="text-center text-xs text-muted-foreground">
                Sesión expira: {sessionTimeout?.toLocaleTimeString('es-ES')}
              </div>
            )}

            {/* Compliance Badges */}
            <ComplianceBadges />
          </div>
        </div>

        {/* Right Side - Security & Support Info */}
        <div className="lg:w-96 bg-muted/30 border-l border-border p-6 lg:p-8 space-y-6">
          <div className="text-center lg:text-left">
            <h2 className="text-xl font-semibold text-foreground mb-2">
              Portal Administrativo
            </h2>
            <p className="text-sm text-muted-foreground">
              Acceso seguro para la gestión y administración de la plataforma HealthConnect.
            </p>
          </div>

          <SecurityFeatures />
          <TechnicalSupport />

          {/* System Status */}
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-foreground mb-3">Estado del Sistema</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Servidor Principal</span>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-success rounded-full mr-2"></div>
                  <span className="text-xs text-success">Operativo</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Base de Datos</span>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-success rounded-full mr-2"></div>
                  <span className="text-xs text-success">Conectada</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Última Actualización</span>
                <span className="text-xs text-muted-foreground">13/11/2025 19:14</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

AdminLoginInteractive.propTypes = {
  initialData: PropTypes?.shape({
    systemStatus: PropTypes?.string,
    lastUpdate: PropTypes?.string
  })
};

export default AdminLoginInteractive;