'use client';

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import LoginHeader from './LoginHeader';
import LoginForm from './LoginForm';
import TrustIndicators from './TrustIndicators';

const UserLoginInteractive = ({ initialData }) => {
  const [loginAttempts, setLoginAttempts] = useState(0);
  const [lastLoginTime, setLastLoginTime] = useState(null);

  useEffect(() => {
    // Check for saved login preferences
    try {
      const savedData = localStorage.getItem('healthconnect_login_prefs');
      if (savedData) {
        const prefs = JSON.parse(savedData);
        setLastLoginTime(prefs?.lastLoginTime);
      }
    } catch (error) {
      console.error('Error loading login preferences:', error);
    }
  }, []);

  const handleLogin = (userRole, email) => {
    const loginData = {
      userRole,
      email,
      loginTime: new Date()?.toISOString(),
      attempts: loginAttempts + 1
    };

    try {
      localStorage.setItem('healthconnect_login_prefs', JSON.stringify({
        lastLoginTime: loginData?.loginTime,
        userRole: loginData?.userRole
      }));
      
      localStorage.setItem('healthconnect_user_session', JSON.stringify({
        isAuthenticated: true,
        userRole: loginData?.userRole,
        email: loginData?.email,
        loginTime: loginData?.loginTime
      }));
    } catch (error) {
      console.error('Error saving login data:', error);
    }

    setLoginAttempts(prev => prev + 1);
    setLastLoginTime(loginData?.loginTime);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex flex-col lg:flex-row min-h-screen">
        {/* Left Side - Login Form */}
        <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-lg space-y-8">
            <LoginHeader />
            <LoginForm onLogin={handleLogin} />
          </div>
        </div>

        {/* Right Side - Trust Indicators */}
        <div className="flex-1 bg-muted/30 flex items-center justify-center p-6 lg:p-12">
          <div className="w-full max-w-md space-y-6">
            <div className="text-center mb-8">
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                Plataforma Segura y Confiable
              </h3>
              <p className="text-muted-foreground">
                Tu salud y privacidad son nuestra prioridad
              </p>
            </div>
            <TrustIndicators />
            
            {lastLoginTime && (
              <div className="mt-6 p-4 bg-card border border-border rounded-lg">
                <p className="text-sm text-muted-foreground text-center">
                  Último acceso: {new Date(lastLoginTime)?.toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

UserLoginInteractive.propTypes = {
  initialData: PropTypes?.shape({
    redirectUrl: PropTypes?.string,
    message: PropTypes?.string
  })
};

export default UserLoginInteractive;