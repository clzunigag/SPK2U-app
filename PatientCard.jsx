import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const PatientCard = ({ patient, onViewDetails, onStartChat }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success text-success-foreground';
      case 'inactive':
        return 'bg-muted text-muted-foreground';
      case 'pending':
        return 'bg-warning text-warning-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-card p-6 hover:shadow-card transition-shadow duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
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
            <p className="text-sm text-muted-foreground">
              {patient?.age} años • {patient?.gender}
            </p>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(patient?.status)}`}>
          {patient?.status === 'active' ? 'Activo' : 
           patient?.status === 'inactive' ? 'Inactivo' : 'Pendiente'}
        </span>
      </div>
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Última consulta:</span>
          <span className="text-foreground font-medium">
            {formatDate(patient?.lastConsultation)}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Total consultas:</span>
          <span className="text-foreground font-medium">
            {patient?.totalConsultations}
          </span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Condición principal:</span>
          <span className="text-foreground font-medium">
            {patient?.primaryCondition}
          </span>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-sm text-muted-foreground mb-2">Intereses de salud:</p>
        <div className="flex flex-wrap gap-2">
          {patient?.healthInterests?.slice(0, 3)?.map((interest, index) => (
            <span
              key={index}
              className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-button"
            >
              {interest}
            </span>
          ))}
          {patient?.healthInterests?.length > 3 && (
            <span className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-button">
              +{patient?.healthInterests?.length - 3} más
            </span>
          )}
        </div>
      </div>
      <div className="flex space-x-3">
        <button
          onClick={() => onViewDetails(patient?.id)}
          className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-button text-sm font-medium hover:bg-primary/90 transition-colors duration-200"
        >
          <Icon name="DocumentTextIcon" size={16} />
          <span>Ver Historial</span>
        </button>
        <button
          onClick={() => onStartChat(patient?.id)}
          className="flex items-center justify-center px-4 py-2 border border-border text-foreground rounded-button text-sm font-medium hover:bg-muted transition-colors duration-200"
        >
          <Icon name="ChatBubbleLeftRightIcon" size={16} />
        </button>
      </div>
    </div>
  );
};

PatientCard.propTypes = {
  patient: PropTypes?.shape({
    id: PropTypes?.string?.isRequired,
    name: PropTypes?.string?.isRequired,
    age: PropTypes?.number?.isRequired,
    gender: PropTypes?.string?.isRequired,
    avatar: PropTypes?.string?.isRequired,
    avatarAlt: PropTypes?.string?.isRequired,
    status: PropTypes?.oneOf(['active', 'inactive', 'pending'])?.isRequired,
    lastConsultation: PropTypes?.string?.isRequired,
    totalConsultations: PropTypes?.number?.isRequired,
    primaryCondition: PropTypes?.string?.isRequired,
    healthInterests: PropTypes?.arrayOf(PropTypes?.string)?.isRequired
  })?.isRequired,
  onViewDetails: PropTypes?.func?.isRequired,
  onStartChat: PropTypes?.func?.isRequired
};

export default PatientCard;