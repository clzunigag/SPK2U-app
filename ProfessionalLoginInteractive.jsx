'use client';

import React, { useState, useEffect } from 'react';
import ProfessionalLoginForm from './ProfessionalLoginForm';
import ProfessionalVerificationBadge from './ProfessionalVerificationBadge';
import ProfessionalResources from './ProfessionalResources';
import PropTypes from 'prop-types';

const ProfessionalLoginInteractive = ({ initialData }) => {
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [lastLoginTime, setLastLoginTime] = useState(null);

  useEffect(() => {
    // Check for existing professional session
    try {
      const savedSession = localStorage.getItem('professionalSession');
      if (savedSession) {
        const sessionData = JSON.parse(savedSession);
        setLastLoginTime(sessionData?.loginTime);
      }
    } catch (error) {
      console.error('Error loading session data:', error);
    }
  }, []);

  const handleLoginSubmit = (formData) => {
    setLoginAttempts(prev => prev + 1);
    
    try {
      const loginData = {
        email: formData?.email,
        loginTime: new Date()?.toISOString(),
        attempts: loginAttempts + 1
      };
      
      localStorage.setItem('professionalLoginData', JSON.stringify(loginData));
    } catch (error) {
      console.error('Error saving login data:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
              Portal Profesional HealthConnect
            </h1>
            <p className="text-lg text-muted-foreground">
              Acceso seguro para profesionales médicos certificados
            </p>
          </div>

          {/* Main Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Login Form */}
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
                <div className="mb-6">
                  <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
                    Iniciar Sesión
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Ingrese sus credenciales profesionales verificadas
                  </p>
                </div>
                
                <ProfessionalLoginForm onSubmit={handleLoginSubmit} />
              </div>

              {/* Login Statistics */}
              {loginAttempts > 0 && (
                <div className="mt-4 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Intentos de acceso: {loginAttempts}
                  </p>
                  {lastLoginTime && (
                    <p className="text-xs text-muted-foreground mt-1">
                      Último acceso: {new Date(lastLoginTime)?.toLocaleString('es-ES')}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Middle Column - Verification Badge */}
            <div className="lg:col-span-1">
              <ProfessionalVerificationBadge 
                title={initialData?.verificationTitle}
                subtitle={initialData?.verificationSubtitle}
                features={initialData?.verificationFeatures}
              />
            </div>

            {/* Right Column - Professional Resources */}
            <div className="lg:col-span-1">
              <ProfessionalResources resources={initialData?.resources} />
            </div>
          </div>

          {/* Bottom Section - Additional Information */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Platform Statistics */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Estadísticas de la Plataforma
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-primary">1,247</p>
                  <p className="text-sm text-muted-foreground">Profesionales Activos</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-accent">8,932</p>
                  <p className="text-sm text-muted-foreground">Consultas Mensuales</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-secondary">98.5%</p>
                  <p className="text-sm text-muted-foreground">Satisfacción</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-warning">24/7</p>
                  <p className="text-sm text-muted-foreground">Disponibilidad</p>
                </div>
              </div>
            </div>

            {/* Security Information */}
            <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
              <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                Seguridad y Cumplimiento
              </h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-sm text-foreground">Certificación ISO 27001</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-sm text-foreground">Cumplimiento GDPR</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-sm text-foreground">Encriptación End-to-End</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-sm text-foreground">Auditorías Regulares</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ProfessionalLoginInteractive.propTypes = {
  initialData: PropTypes?.shape({
    verificationTitle: PropTypes?.string,
    verificationSubtitle: PropTypes?.string,
    verificationFeatures: PropTypes?.array,
    resources: PropTypes?.array
  })
};

export default ProfessionalLoginInteractive;