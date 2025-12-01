import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const ActivitySummary = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'profile_update':
        return 'UserIcon';
      case 'chat':
        return 'ChatBubbleLeftRightIcon';
      case 'login':
        return 'ArrowRightOnRectangleIcon';
      case 'interests':
        return 'HeartIcon';
      case 'security':
        return 'LockClosedIcon';
      default:
        return 'InformationCircleIcon';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'profile_update':
        return 'text-blue-600';
      case 'chat':
        return 'text-green-600';
      case 'login':
        return 'text-purple-600';
      case 'interests':
        return 'text-red-600';
      case 'security':
        return 'text-orange-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Actividad Reciente
        </h2>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors duration-200">
          Ver todo
        </button>
      </div>
      <div className="space-y-4">
        {activities?.map((activity) => (
          <div key={activity?.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors duration-200">
            <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center`}>
              <Icon 
                name={getActivityIcon(activity?.type)} 
                size={16} 
                className={getActivityColor(activity?.type)}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">
                {activity?.title}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {activity?.description}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {activity?.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>
      {activities?.length === 0 && (
        <div className="text-center py-8">
          <Icon name="ClockIcon" size={48} className="text-muted-foreground mx-auto mb-3" />
          <p className="text-muted-foreground">No hay actividad reciente</p>
        </div>
      )}
    </div>
  );
};

ActivitySummary.propTypes = {
  activities: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      type: PropTypes?.string?.isRequired,
      title: PropTypes?.string?.isRequired,
      description: PropTypes?.string?.isRequired,
      timestamp: PropTypes?.string?.isRequired
    })
  )?.isRequired
};

export default ActivitySummary;