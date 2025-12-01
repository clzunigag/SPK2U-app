import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'message': return 'ChatBubbleLeftRightIcon';
      case 'consultation': return 'UserIcon';
      case 'prescription': return 'DocumentTextIcon';
      case 'appointment': return 'CalendarIcon';
      case 'note': return 'PencilIcon';
      default: return 'BellIcon';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'message': return 'text-primary bg-primary/10';
      case 'consultation': return 'text-accent bg-accent/10';
      case 'prescription': return 'text-warning bg-warning/10';
      case 'appointment': return 'text-secondary bg-secondary/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const activityTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - activityTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Ahora mismo';
    if (diffInMinutes < 60) return `Hace ${diffInMinutes} min`;
    if (diffInMinutes < 1440) return `Hace ${Math.floor(diffInMinutes / 60)} h`;
    return `Hace ${Math.floor(diffInMinutes / 1440)} días`;
  };

  return (
    <div className="bg-card rounded-card border border-border shadow-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-heading font-semibold text-foreground">
            Actividad Reciente
          </h2>
          <Icon name="ClockIcon" size={20} className="text-muted-foreground" />
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4">
          {activities?.map((activity) => (
            <div
              key={activity?.id}
              className="flex items-start space-x-4 p-3 bg-background rounded-card hover:shadow-card transition-shadow duration-200"
            >
              <div className={`p-2 rounded-card ${getActivityColor(activity?.type)}`}>
                <Icon name={getActivityIcon(activity?.type)} size={16} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  {activity?.patient && (
                    <AppImage
                      src={activity?.patient?.avatar}
                      alt={activity?.patient?.avatarAlt}
                      className="w-6 h-6 rounded-full object-cover"
                    />
                  )}
                  <h3 className="text-sm font-medium text-foreground truncate">
                    {activity?.title}
                  </h3>
                </div>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                  {activity?.description}
                </p>
                <div className="flex items-center space-x-2 mt-2 text-xs text-muted-foreground">
                  <span>{formatTimeAgo(activity?.timestamp)}</span>
                  {activity?.patient && (
                    <>
                      <span>•</span>
                      <span>{activity?.patient?.name}</span>
                    </>
                  )}
                </div>
              </div>
              
              <div className="flex-shrink-0">
                <Icon name="ChevronRightIcon" size={16} className="text-muted-foreground" />
              </div>
            </div>
          ))}
        </div>
        
        {activities?.length === 0 && (
          <div className="text-center py-12">
            <Icon name="ClockIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No hay actividad reciente</h3>
            <p className="text-muted-foreground">
              La actividad de tus consultas aparecerá aquí
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

RecentActivity.propTypes = {
  activities: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      type: PropTypes?.oneOf(['message', 'consultation', 'prescription', 'appointment', 'note'])?.isRequired,
      title: PropTypes?.string?.isRequired,
      description: PropTypes?.string?.isRequired,
      timestamp: PropTypes?.string?.isRequired,
      patient: PropTypes?.shape({
        name: PropTypes?.string?.isRequired,
        avatar: PropTypes?.string?.isRequired,
        avatarAlt: PropTypes?.string?.isRequired
      })
    })
  )?.isRequired
};

export default RecentActivity;