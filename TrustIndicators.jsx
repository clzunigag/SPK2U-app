import React from 'react';
import Icon from '@/components/ui/AppIcon';

const TrustIndicators = () => {
  const securityFeatures = [
    {
      icon: 'ShieldCheckIcon',
      title: 'Conexión Segura',
      description: 'Cifrado SSL de 256 bits'
    },
    {
      icon: 'LockClosedIcon',
      title: 'Datos Protegidos',
      description: 'Cumplimiento GDPR'
    },
    {
      icon: 'CheckBadgeIcon',
      title: 'Certificado Médico',
      description: 'Profesionales verificados'
    }
  ];

  const certifications = [
    'ISO 27001 Certificado',
    'GDPR Compliant',
    'Datos Médicos Seguros',
    'Profesionales Licenciados'
  ];

  return (
    <div className="space-y-6">
      {/* Security Features */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {securityFeatures?.map((feature, index) => (
          <div 
            key={index}
            className="flex flex-col items-center text-center p-4 bg-muted/50 rounded-lg border border-border"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-3">
              <Icon name={feature?.icon} size={24} className="text-primary" />
            </div>
            <h3 className="text-sm font-medium text-foreground mb-1">
              {feature?.title}
            </h3>
            <p className="text-xs text-muted-foreground">
              {feature?.description}
            </p>
          </div>
        ))}
      </div>
      {/* Certifications */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-sm font-medium text-foreground mb-3 flex items-center">
          <Icon name="AcademicCapIcon" size={16} className="mr-2 text-primary" />
          Certificaciones y Cumplimiento
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {certifications?.map((cert, index) => (
            <div key={index} className="flex items-center text-xs text-muted-foreground">
              <Icon name="CheckIcon" size={14} className="mr-2 text-success flex-shrink-0" />
              <span>{cert}</span>
            </div>
          ))}
        </div>
      </div>
      {/* Privacy Notice */}
      <div className="text-center">
        <p className="text-xs text-muted-foreground">
          Al iniciar sesión, aceptas nuestros{' '}
          <a href="/terms" className="text-primary hover:text-primary/80 underline">
            Términos de Servicio
          </a>{' '}
          y{' '}
          <a href="/privacy" className="text-primary hover:text-primary/80 underline">
            Política de Privacidad
          </a>
        </p>
      </div>
    </div>
  );
};

export default TrustIndicators;