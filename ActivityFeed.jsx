import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const ActivityFeed = ({ activities }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case 'user_registration':
        return 'UserPlusIcon';
      case 'message_sent':
        return 'ChatBubbleLeftRightIcon';
      case 'content_published':
        return 'DocumentTextIcon';
      case 'professional_joined':
        return 'UserGroupIcon';
      default:
        return 'BellIcon';
    }
  };

  const getActivityColor = (type) => {
    switch (type) {
      case 'user_registration':
        return 'text-success';
      case 'message_sent':
        return 'text-primary';
      case 'content_published':
        return 'text-warning';
      case 'professional_joined':
        return 'text-accent';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className="bg-card border border-border rounded-card p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Actividad Reciente
        </h3>
        <Icon name="ClockIcon" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {activities?.map((activity) => (
          <div key={activity?.id} className="flex items-start space-x-3 p-3 rounded-button hover:bg-muted transition-colors duration-200">
            <div className={`flex-shrink-0 w-8 h-8 rounded-full bg-muted flex items-center justify-center ${getActivityColor(activity?.type)}`}>
              <Icon name={getActivityIcon(activity?.type)} size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">
                {activity?.description}
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                {activity?.timestamp}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

ActivityFeed.propTypes = {
  activities: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired,
      type: PropTypes?.string?.isRequired,
      description: PropTypes?.string?.isRequired,
      timestamp: PropTypes?.string?.isRequired
    })
  )?.isRequired
};

export default ActivityFeed;