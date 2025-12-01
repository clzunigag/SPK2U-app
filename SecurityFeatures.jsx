import React from 'react';
import Icon from '@/components/ui/AppIcon';

const SecurityFeatures = () => {
  const securityFeatures = [
    {
      icon: 'ShieldCheckIcon',
      title: 'Conexión Segura',
      description: 'Cifrado SSL/TLS de extremo a extremo'
    },
    {
      icon: 'LockClosedIcon',
      title: 'Autenticación 2FA',
      description: 'Verificación de dos factores obligatoria'
    },
    {
      icon: 'ClockIcon',
      title: 'Sesión Controlada',
      description: 'Tiempo de sesión limitado por seguridad'
    },
    {
      icon: 'DocumentCheckIcon',
      title: 'Cumplimiento GDPR',
      description: 'Protección de datos certificada'
    }
  ];

  return (
    <div className="bg-muted/50 rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
        <Icon name="ShieldExclamationIcon" size={24} className="text-primary mr-2" />
        Características de Seguridad
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {securityFeatures?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <div className="flex-shrink-0 w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name={feature?.icon} size={16} className="text-primary" />
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground">{feature?.title}</h4>
              <p className="text-xs text-muted-foreground mt-1">{feature?.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SecurityFeatures;