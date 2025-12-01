import React from 'react';
import Icon from '@/components/ui/AppIcon';
import PropTypes from 'prop-types';

const TrustSignals = ({ certifications }) => {
  return (
    <div className="w-full max-w-md mx-auto mt-8">
      <div className="bg-card border border-border rounded-button p-6">
        <div className="text-center mb-4">
          <Icon name="ShieldCheckIcon" size={32} className="text-success mx-auto mb-2" />
          <h3 className="text-lg font-heading font-semibold text-foreground">
            Plataforma Segura y Certificada
          </h3>
        </div>

        <div className="space-y-4">
          <div className="flex items-start space-x-3">
            <Icon name="LockClosedIcon" size={20} className="text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Privacidad Garantizada
              </p>
              <p className="text-xs text-muted-foreground">
                Sus datos están protegidos con encriptación de nivel bancario
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Icon name="UserGroupIcon" size={20} className="text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Profesionales Verificados
              </p>
              <p className="text-xs text-muted-foreground">
                Todos nuestros profesionales están certificados y verificados
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-3">
            <Icon name="ClockIcon" size={20} className="text-primary mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">
                Disponible 24/7
              </p>
              <p className="text-xs text-muted-foreground">
                Acceso a consultas y recursos de salud en cualquier momento
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <div className="flex items-center justify-center space-x-4">
            {certifications?.map((cert) => (
              <div key={cert?.id} className="text-center">
                <div className="w-12 h-12 bg-muted rounded-button flex items-center justify-center mb-1">
                  <Icon name={cert?.icon} size={24} className="text-primary" />
                </div>
                <p className="text-xs text-muted-foreground">{cert?.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 text-center">
          <p className="text-xs text-muted-foreground">
            Cumplimos con las normativas de protección de datos y privacidad médica
          </p>
        </div>
      </div>
    </div>
  );
};

TrustSignals.propTypes = {
  certifications: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      name: PropTypes?.string?.isRequired,
      icon: PropTypes?.string?.isRequired
    })
  )?.isRequired
};

export default TrustSignals;