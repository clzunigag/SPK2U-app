import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const PatientDetailsPanel = ({ patient, onClose }) => {
  if (!patient) return null;

  const formatDate = (dateString) => {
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
    <div className="bg-card border border-border rounded-card p-6 h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Historial del Paciente
        </h2>
        <button
          onClick={onClose}
          className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-button transition-colors duration-200"
        >
          <Icon name="XMarkIcon" size={20} />
        </button>
      </div>
      {/* Patient Info */}
      <div className="mb-6">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-16 h-16 rounded-full overflow-hidden bg-muted">
            <AppImage
              src={patient?.avatar}
              alt={patient?.avatarAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-lg font-heading font-semibold text-foreground">
              {patient?.name}
            </h3>
            <p className="text-muted-foreground">
              {patient?.age} años • {patient?.gender}
            </p>
            <p className="text-sm text-muted-foreground">
              Registrado: {formatDate(patient?.registrationDate)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground">Email:</span>
            <p className="text-foreground font-medium">{patient?.email}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Teléfono:</span>
            <p className="text-foreground font-medium">{patient?.phone}</p>
          </div>
        </div>
      </div>
      {/* Health Interests */}
      <div className="mb-6">
        <h4 className="text-sm font-heading font-medium text-foreground mb-3">
          Intereses de Salud
        </h4>
        <div className="flex flex-wrap gap-2">
          {patient?.healthInterests?.map((interest, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-accent/10 text-accent text-sm rounded-button"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
      {/* Consultation History */}
      <div className="mb-6">
        <h4 className="text-sm font-heading font-medium text-foreground mb-3">
          Historial de Consultas
        </h4>
        <div className="space-y-3">
          {patient?.consultationHistory?.map((consultation) => (
            <div
              key={consultation?.id}
              className="border border-border rounded-card p-4"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">
                  {consultation?.topic}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(consultation?.date)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">
                {consultation?.summary}
              </p>
              <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                <span>Dr. {consultation?.professional}</span>
                <span>Duración: {consultation?.duration} min</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Professional Notes */}
      <div>
        <h4 className="text-sm font-heading font-medium text-foreground mb-3">
          Notas Profesionales
        </h4>
        <div className="space-y-3">
          {patient?.professionalNotes?.map((note) => (
            <div
              key={note?.id}
              className="border border-border rounded-card p-4 bg-muted/30"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">
                  Dr. {note?.professional}
                </span>
                <span className="text-xs text-muted-foreground">
                  {formatDate(note?.date)}
                </span>
              </div>
              <p className="text-sm text-foreground">{note?.content}</p>
              {note?.recommendations && (
                <div className="mt-2 pt-2 border-t border-border">
                  <p className="text-xs text-muted-foreground mb-1">
                    Recomendaciones:
                  </p>
                  <p className="text-sm text-foreground">{note?.recommendations}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

PatientDetailsPanel.propTypes = {
  patient: PropTypes?.shape({
    id: PropTypes?.string?.isRequired,
    name: PropTypes?.string?.isRequired,
    age: PropTypes?.number?.isRequired,
    gender: PropTypes?.string?.isRequired,
    avatar: PropTypes?.string?.isRequired,
    avatarAlt: PropTypes?.string?.isRequired,
    email: PropTypes?.string?.isRequired,
    phone: PropTypes?.string?.isRequired,
    registrationDate: PropTypes?.string?.isRequired,
    healthInterests: PropTypes?.arrayOf(PropTypes?.string)?.isRequired,
    consultationHistory: PropTypes?.arrayOf(PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      topic: PropTypes?.string?.isRequired,
      date: PropTypes?.string?.isRequired,
      summary: PropTypes?.string?.isRequired,
      professional: PropTypes?.string?.isRequired,
      duration: PropTypes?.number?.isRequired
    }))?.isRequired,
    professionalNotes: PropTypes?.arrayOf(PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      professional: PropTypes?.string?.isRequired,
      date: PropTypes?.string?.isRequired,
      content: PropTypes?.string?.isRequired,
      recommendations: PropTypes?.string
    }))?.isRequired
  }),
  onClose: PropTypes?.func?.isRequired
};

export default PatientDetailsPanel;