import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const ChatSidebar = ({ professional, consultationInfo, isVisible, onClose }) => {
  if (!isVisible) return null;

  return (
    <div className="w-80 bg-card border-l border-border p-6 overflow-y-auto">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Información de Consulta
        </h3>
        <button
          onClick={onClose}
          className="p-1 rounded-button text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200 lg:hidden"
        >
          <Icon name="XMarkIcon" size={20} />
        </button>
      </div>
      {/* Professional Info */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3">Profesional</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Icon name="UserIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">Dr. {professional?.name}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="AcademicCapIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">{professional?.specialization}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="StarIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">{professional?.rating} ({professional?.reviews} reseñas)</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="ClockIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">{professional?.experience} años de experiencia</span>
          </div>
        </div>
      </div>
      {/* Consultation Details */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3">Detalles de Consulta</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-2">
            <Icon name="CalendarIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">{consultationInfo?.date}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="ClockIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">Duración: {consultationInfo?.duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="ChatBubbleLeftRightIcon" size={16} className="text-muted-foreground" />
            <span className="text-sm text-foreground">Tipo: {consultationInfo?.type}</span>
          </div>
        </div>
      </div>
      {/* Previous Interactions */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-foreground mb-3">Interacciones Previas</h4>
        <div className="space-y-3">
          {consultationInfo?.previousInteractions?.map((interaction) => (
            <div key={interaction?.id} className="p-3 bg-muted rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-medium text-foreground">{interaction?.date}</span>
                <span className="text-xs text-muted-foreground">{interaction?.type}</span>
              </div>
              <p className="text-xs text-muted-foreground">{interaction?.summary}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Quick Actions */}
      <div>
        <h4 className="text-sm font-medium text-foreground mb-3">Acciones Rápidas</h4>
        <div className="space-y-2">
          <button className="w-full flex items-center space-x-2 p-2 text-left rounded-button text-sm text-foreground hover:bg-muted transition-colors duration-200">
            <Icon name="DocumentTextIcon" size={16} />
            <span>Ver Historial Médico</span>
          </button>
          <button className="w-full flex items-center space-x-2 p-2 text-left rounded-button text-sm text-foreground hover:bg-muted transition-colors duration-200">
            <Icon name="CalendarIcon" size={16} />
            <span>Programar Cita</span>
          </button>
          <button className="w-full flex items-center space-x-2 p-2 text-left rounded-button text-sm text-foreground hover:bg-muted transition-colors duration-200">
            <Icon name="ShareIcon" size={16} />
            <span>Compartir Información</span>
          </button>
        </div>
      </div>
    </div>
  );
};

ChatSidebar.propTypes = {
  professional: PropTypes?.shape({
    name: PropTypes?.string?.isRequired,
    specialization: PropTypes?.string?.isRequired,
    rating: PropTypes?.number?.isRequired,
    reviews: PropTypes?.number?.isRequired,
    experience: PropTypes?.number?.isRequired
  })?.isRequired,
  consultationInfo: PropTypes?.shape({
    date: PropTypes?.string?.isRequired,
    duration: PropTypes?.string?.isRequired,
    type: PropTypes?.string?.isRequired,
    previousInteractions: PropTypes?.arrayOf(
      PropTypes?.shape({
        id: PropTypes?.string?.isRequired,
        date: PropTypes?.string?.isRequired,
        type: PropTypes?.string?.isRequired,
        summary: PropTypes?.string?.isRequired
      })
    )?.isRequired
  })?.isRequired,
  isVisible: PropTypes?.bool?.isRequired,
  onClose: PropTypes?.func?.isRequired
};

export default ChatSidebar;