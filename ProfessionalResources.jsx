import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import PropTypes from 'prop-types';

const ProfessionalResources = ({ resources = [] }) => {
  const defaultResources = [
    {
      title: "Formación Continuada",
      description: "Acceso a cursos y certificaciones médicas",
      icon: "AcademicCapIcon",
      link: "/professional-education",
      external: false
    },
    {
      title: "Protocolos Clínicos",
      description: "Guías actualizadas de práctica médica",
      icon: "DocumentTextIcon", 
      link: "/clinical-protocols",
      external: false
    },
    {
      title: "Soporte Técnico",
      description: "Asistencia para el uso de la plataforma",
      icon: "WrenchScrewdriverIcon",
      link: "mailto:soporte@healthconnect.es",
      external: true
    },
    {
      title: "Colegio Médico",
      description: "Enlace al colegio profesional",
      icon: "BuildingOfficeIcon",
      link: "https://www.cgcom.es",
      external: true
    }
  ];

  const displayResources = resources?.length > 0 ? resources : defaultResources;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-2">
          Recursos Profesionales
        </h3>
        <p className="text-sm text-muted-foreground">
          Herramientas y enlaces útiles para profesionales médicos
        </p>
      </div>
      {/* Resources Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {displayResources?.map((resource, index) => (
          <div key={index}>
            {resource?.external ? (
              <a
                href={resource?.link}
                target="_blank"
                rel="noopener noreferrer"
                className="block p-4 bg-muted hover:bg-muted/80 rounded-lg transition-colors duration-200 group"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-200">
                    <Icon name={resource?.icon} size={20} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h4 className="text-sm font-medium text-foreground truncate">
                        {resource?.title}
                      </h4>
                      <Icon name="ArrowTopRightOnSquareIcon" size={14} className="text-muted-foreground flex-shrink-0" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {resource?.description}
                    </p>
                  </div>
                </div>
              </a>
            ) : (
              <Link
                href={resource?.link}
                className="block p-4 bg-muted hover:bg-muted/80 rounded-lg transition-colors duration-200 group"
              >
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-200">
                    <Icon name={resource?.icon} size={20} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-foreground truncate">
                      {resource?.title}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {resource?.description}
                    </p>
                  </div>
                </div>
              </Link>
            )}
          </div>
        ))}
      </div>
      {/* Contact Information */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="bg-accent/5 rounded-lg p-4">
          <div className="flex items-center space-x-3 mb-3">
            <Icon name="PhoneIcon" size={20} className="text-accent" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Línea Directa Profesional
              </p>
              <p className="text-sm text-muted-foreground">
                +34 900 123 456 (24h)
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Icon name="EnvelopeIcon" size={20} className="text-accent" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Soporte Profesional
              </p>
              <p className="text-sm text-muted-foreground">
                profesionales@healthconnect.es
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Emergency Notice */}
      <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
        <div className="flex items-start space-x-2">
          <Icon name="ExclamationTriangleIcon" size={16} className="text-warning flex-shrink-0 mt-0.5" />
          <p className="text-xs text-warning">
            <span className="font-medium">Importante:</span> Para emergencias médicas, 
            contacte directamente con los servicios de urgencia (112).
          </p>
        </div>
      </div>
    </div>
  );
};

ProfessionalResources.propTypes = {
  resources: PropTypes?.arrayOf(
    PropTypes?.shape({
      title: PropTypes?.string?.isRequired,
      description: PropTypes?.string?.isRequired,
      icon: PropTypes?.string?.isRequired,
      link: PropTypes?.string?.isRequired,
      external: PropTypes?.bool?.isRequired
    })
  )
};

export default ProfessionalResources;