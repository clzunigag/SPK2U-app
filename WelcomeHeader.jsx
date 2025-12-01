import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const WelcomeHeader = ({ userName, lastLogin }) => {
  const getGreeting = () => {
    const hour = new Date()?.getHours();
    if (hour < 12) return 'Buenos días';
    if (hour < 18) return 'Buenas tardes';
    return 'Buenas noches';
  };

  const formatLastLogin = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date?.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-lg p-6 mb-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-heading font-bold mb-2">
            {getGreeting()}, {userName}
          </h1>
          <p className="text-primary-foreground/80 mb-1">
            Bienvenido a tu panel de salud personal
          </p>
          {lastLogin && (
            <p className="text-xs text-primary-foreground/70">
              Último acceso: {formatLastLogin(lastLogin)}
            </p>
          )}
        </div>
        
        <div className="hidden md:flex items-center space-x-4">
          <div className="bg-primary-foreground/10 p-3 rounded-full">
            <Icon name="HeartIcon" size={32} className="text-primary-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
};

WelcomeHeader.propTypes = {
  userName: PropTypes?.string?.isRequired,
  lastLogin: PropTypes?.string
};

export default WelcomeHeader;