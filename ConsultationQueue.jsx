import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const ConsultationQueue = ({ consultations }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent': return 'text-error bg-error/10 border-error/20';
      case 'high': return 'text-warning bg-warning/10 border-warning/20';
      case 'normal': return 'text-accent bg-accent/10 border-accent/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'waiting': return 'text-warning bg-warning/10';
      case 'in-progress': return 'text-accent bg-accent/10';
      case 'completed': return 'text-success bg-success/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-card border border-border shadow-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Cola de Consultas Activas
          </h2>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Icon name="ClockIcon" size={16} />
            <span>Actualizado hace 2 min</span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {consultations?.map((consultation) => (
            <div
              key={consultation?.id}
              className="flex items-center justify-between p-4 bg-background rounded-card border border-border hover:shadow-card transition-shadow duration-200"
            >
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <AppImage
                    src={consultation?.patient?.avatar}
                    alt={consultation?.patient?.avatarAlt}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-card ${getPriorityColor(consultation?.priority)}`} />
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium text-foreground">{consultation?.patient?.name}</h3>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full border ${getPriorityColor(consultation?.priority)}`}>
                      {consultation?.priority === 'urgent' ? 'Urgente' : 
                       consultation?.priority === 'high' ? 'Alta' : 'Normal'}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {consultation?.lastMessage}
                  </p>
                  <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                    <span>Edad: {consultation?.patient?.age} años</span>
                    <span>•</span>
                    <span>Especialidad: {consultation?.specialty}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(consultation?.status)}`}>
                    {consultation?.status === 'waiting' ? 'Esperando' :
                     consultation?.status === 'in-progress' ? 'En Progreso' : 'Completado'}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {consultation?.waitTime}
                  </p>
                </div>
                
                <div className="flex items-center space-x-2">
                  {consultation?.unreadCount > 0 && (
                    <span className="bg-error text-error-foreground text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                      {consultation?.unreadCount}
                    </span>
                  )}
                  <Icon name="ChevronRightIcon" size={20} className="text-muted-foreground" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {consultations?.length === 0 && (
          <div className="text-center py-12">
            <Icon name="ChatBubbleLeftRightIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No hay consultas activas</h3>
            <p className="text-muted-foreground">
              Las nuevas consultas de pacientes aparecerán aquí
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

ConsultationQueue.propTypes = {
  consultations: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      patient: PropTypes?.shape({
        name: PropTypes?.string?.isRequired,
        age: PropTypes?.number?.isRequired,
        avatar: PropTypes?.string?.isRequired,
        avatarAlt: PropTypes?.string?.isRequired
      })?.isRequired,
      priority: PropTypes?.oneOf(['urgent', 'high', 'normal'])?.isRequired,
      status: PropTypes?.oneOf(['waiting', 'in-progress', 'completed'])?.isRequired,
      lastMessage: PropTypes?.string?.isRequired,
      specialty: PropTypes?.string?.isRequired,
      waitTime: PropTypes?.string?.isRequired,
      unreadCount: PropTypes?.number?.isRequired
    })
  )?.isRequired
};

export default ConsultationQueue;