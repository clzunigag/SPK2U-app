import React from 'react';
import Icon from '@/components/ui/AppIcon';

const TechnicalSupport = () => {
  const supportOptions = [
    {
      icon: 'PhoneIcon',
      title: 'Soporte Telefónico',
      contact: '+34 900 123 456',
      availability: '24/7 para administradores'
    },
    {
      icon: 'EnvelopeIcon',
      title: 'Email Técnico',
      contact: 'admin-support@healthconnect.es',
      availability: 'Respuesta en 2 horas'
    },
    {
      icon: 'ChatBubbleLeftRightIcon',
      title: 'Chat Interno',
      contact: 'Sistema de tickets',
      availability: 'Acceso desde panel admin'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
        <Icon name="LifebuoyIcon" size={24} className="text-primary mr-2" />
        Soporte Técnico Administrativo
      </h3>
      <div className="space-y-4">
        {supportOptions?.map((option, index) => (
          <div key={index} className="flex items-start space-x-4 p-3 bg-muted/30 rounded-lg">
            <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name={option?.icon} size={20} className="text-primary" />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium text-foreground">{option?.title}</h4>
              <p className="text-sm text-primary font-medium">{option?.contact}</p>
              <p className="text-xs text-muted-foreground mt-1">{option?.availability}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start">
          <Icon name="ExclamationTriangleIcon" size={20} className="text-warning mr-2 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-foreground">Acceso de Emergencia</h4>
            <p className="text-xs text-muted-foreground mt-1">
              Para problemas críticos del sistema, contacte inmediatamente al número de emergencia técnica.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TechnicalSupport;