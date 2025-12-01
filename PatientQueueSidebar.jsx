import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const PatientQueueSidebar = ({ patients, selectedPatientId, onPatientSelect, isCollapsed }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'bg-error text-error-foreground';
      case 'high':
        return 'bg-warning text-warning-foreground';
      case 'normal':
        return 'bg-success text-success-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'ExclamationTriangleIcon';
      case 'high':
        return 'ClockIcon';
      case 'normal':
        return 'CheckCircleIcon';
      default:
        return 'InformationCircleIcon';
    }
  };

  if (isCollapsed) {
    return (
      <div className="w-16 bg-card border-r border-border h-full">
        <div className="p-2 space-y-2">
          {patients?.slice(0, 5)?.map((patient) => (
            <button
              key={patient?.id}
              onClick={() => onPatientSelect(patient?.id)}
              className={`
                w-12 h-12 rounded-full border-2 transition-all duration-200 relative
                ${selectedPatientId === patient?.id 
                  ? 'border-primary ring-2 ring-primary/20' :'border-border hover:border-primary/50'
                }
              `}
            >
              <AppImage
                src={patient?.avatar}
                alt={patient?.avatarAlt}
                className="w-full h-full rounded-full object-cover"
              />
              {patient?.unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {patient?.unreadCount > 9 ? '9+' : patient?.unreadCount}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-card border-r border-border h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-heading font-semibold text-foreground">
            Cola de Pacientes
          </h2>
          <span className="bg-primary text-primary-foreground text-sm px-2 py-1 rounded-full">
            {patients?.length}
          </span>
        </div>
        
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="ClockIcon" size={16} />
          <span>Tiempo promedio de respuesta: 5 min</span>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {patients?.map((patient) => (
          <button
            key={patient?.id}
            onClick={() => onPatientSelect(patient?.id)}
            className={`
              w-full p-4 border-b border-border text-left hover:bg-muted transition-colors duration-200
              ${selectedPatientId === patient?.id ? 'bg-primary/10 border-l-4 border-l-primary' : ''}
            `}
          >
            <div className="flex items-start space-x-3">
              <div className="relative">
                <AppImage
                  src={patient?.avatar}
                  alt={patient?.avatarAlt}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card ${
                  patient?.status === 'online' ? 'bg-success' : 'bg-muted'
                }`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-medium text-foreground truncate">
                    {patient?.name}
                  </h3>
                  <div className="flex items-center space-x-1">
                    <Icon 
                      name={getPriorityIcon(patient?.priority)} 
                      size={14} 
                      className={`${getPriorityColor(patient?.priority)?.split(' ')?.[1]}`}
                    />
                    {patient?.unreadCount > 0 && (
                      <span className="bg-error text-error-foreground text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                        {patient?.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground truncate mb-2">
                  {patient?.lastMessage}
                </p>
                
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    {patient?.lastMessageTime}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs ${getPriorityColor(patient?.priority)}`}>
                    {patient?.priority === 'urgent' ? 'Urgente' : 
                     patient?.priority === 'high' ? 'Alta' : 'Normal'}
                  </span>
                </div>
                
                <div className="flex items-center space-x-2 mt-2 text-xs text-muted-foreground">
                  <Icon name="UserIcon" size={12} />
                  <span>{patient?.age} años</span>
                  <Icon name="MapPinIcon" size={12} />
                  <span>{patient?.location}</span>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
      <div className="p-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Estado:</span>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-success rounded-full" />
            <span className="text-success font-medium">Disponible</span>
          </div>
        </div>
      </div>
    </div>
  );
};

PatientQueueSidebar.propTypes = {
  patients: PropTypes?.arrayOf(PropTypes?.shape({
    id: PropTypes?.string?.isRequired,
    name: PropTypes?.string?.isRequired,
    avatar: PropTypes?.string?.isRequired,
    avatarAlt: PropTypes?.string?.isRequired,
    lastMessage: PropTypes?.string?.isRequired,
    lastMessageTime: PropTypes?.string?.isRequired,
    unreadCount: PropTypes?.number?.isRequired,
    priority: PropTypes?.oneOf(['urgent', 'high', 'normal'])?.isRequired,
    status: PropTypes?.oneOf(['online', 'offline'])?.isRequired,
    age: PropTypes?.number?.isRequired,
    location: PropTypes?.string?.isRequired
  }))?.isRequired,
  selectedPatientId: PropTypes?.string,
  onPatientSelect: PropTypes?.func?.isRequired,
  isCollapsed: PropTypes?.bool
};

export default PatientQueueSidebar;