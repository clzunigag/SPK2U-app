import React from 'react';
import Icon from '@/components/ui/AppIcon';
import PropTypes from 'prop-types';

const ProfessionalVerificationBadge = ({ 
  title = "Acceso Verificado para Profesionales",
  subtitle = "Portal Seguro de Consultas Médicas",
  features = []
}) => {
  const defaultFeatures = [
    {
      icon: "ShieldCheckIcon",
      text: "Verificación de Licencia Médica"
    },
    {
      icon: "LockClosedIcon", 
      text: "Protección de Datos del Paciente"
    },
    {
      icon: "ChatBubbleLeftRightIcon",
      text: "Consultas Seguras en Tiempo Real"
    },
    {
      icon: "DocumentTextIcon",
      text: "Historial Médico Completo"
    }
  ];

  const displayFeatures = features?.length > 0 ? features : defaultFeatures;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="UserIcon" size={32} className="text-primary" />
        </div>
        <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground">
          {subtitle}
        </p>
      </div>
      {/* Professional Features */}
      <div className="space-y-4">
        {displayFeatures?.map((feature, index) => (
          <div key={index} className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name={feature?.icon} size={16} className="text-accent" />
            </div>
            <span className="text-sm text-foreground">{feature?.text}</span>
          </div>
        ))}
      </div>
      {/* Security Notice */}
      <div className="mt-6 p-4 bg-muted rounded-lg">
        <div className="flex items-start space-x-3">
          <Icon name="InformationCircleIcon" size={20} className="text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground mb-1">
              Seguridad Profesional
            </p>
            <p className="text-xs text-muted-foreground">
              Este portal cumple con las normativas de protección de datos médicos y 
              garantiza la confidencialidad de las consultas profesionales.
            </p>
          </div>
        </div>
      </div>
      {/* Professional Support */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Soporte 24/7</span>
          <span>+34 900 123 456</span>
        </div>
      </div>
    </div>
  );
};

ProfessionalVerificationBadge.propTypes = {
  title: PropTypes?.string,
  subtitle: PropTypes?.string,
  features: PropTypes?.arrayOf(
    PropTypes?.shape({
      icon: PropTypes?.string?.isRequired,
      text: PropTypes?.string?.isRequired
    })
  )
};

export default ProfessionalVerificationBadge;