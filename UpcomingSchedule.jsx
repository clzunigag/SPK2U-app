import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const UpcomingSchedule = ({ appointments }) => {
  const getAppointmentTypeColor = (type) => {
    switch (type) {
      case 'consultation': return 'text-primary bg-primary/10 border-primary/20';
      case 'follow-up': return 'text-accent bg-accent/10 border-accent/20';
      case 'emergency': return 'text-error bg-error/10 border-error/20';
      default: return 'text-muted-foreground bg-muted border-border';
    }
  };

  const formatTime = (time) => {
    return new Date(`2025-01-01 ${time}`)?.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  return (
    <div className="bg-card rounded-card border border-border shadow-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Consultas Programadas
          </h2>
          <div className="flex items-center space-x-2">
            <Icon name="CalendarIcon" size={20} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Hoy</span>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {appointments?.map((appointment) => (
            <div
              key={appointment?.id}
              className="flex items-center justify-between p-4 bg-background rounded-card border border-border hover:shadow-card transition-shadow duration-200"
            >
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-lg font-heading font-bold text-foreground">
                    {formatTime(appointment?.time)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {appointment?.duration} min
                  </div>
                </div>
                
                <div className="w-px h-12 bg-border" />
                
                <div className="flex items-center space-x-3">
                  <AppImage
                    src={appointment?.patient?.avatar}
                    alt={appointment?.patient?.avatarAlt}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h3 className="font-medium text-foreground">
                      {appointment?.patient?.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {appointment?.reason}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getAppointmentTypeColor(appointment?.type)}`}>
                  {appointment?.type === 'consultation' ? 'Consulta' :
                   appointment?.type === 'follow-up' ? 'Seguimiento' : 'Emergencia'}
                </span>
                
                <div className="flex items-center space-x-1">
                  {appointment?.isVideoCall && (
                    <Icon name="VideoCameraIcon" size={16} className="text-primary" />
                  )}
                  <Icon name="ChevronRightIcon" size={16} className="text-muted-foreground" />
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {appointments?.length === 0 && (
          <div className="text-center py-12">
            <Icon name="CalendarIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No hay citas programadas</h3>
            <p className="text-muted-foreground">
              Las citas programadas para hoy aparecerán aquí
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

UpcomingSchedule.propTypes = {
  appointments: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      time: PropTypes?.string?.isRequired,
      duration: PropTypes?.number?.isRequired,
      patient: PropTypes?.shape({
        name: PropTypes?.string?.isRequired,
        avatar: PropTypes?.string?.isRequired,
        avatarAlt: PropTypes?.string?.isRequired
      })?.isRequired,
      reason: PropTypes?.string?.isRequired,
      type: PropTypes?.oneOf(['consultation', 'follow-up', 'emergency'])?.isRequired,
      isVideoCall: PropTypes?.bool?.isRequired
    })
  )?.isRequired
};

export default UpcomingSchedule;