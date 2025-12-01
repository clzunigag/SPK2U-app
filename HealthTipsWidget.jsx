import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const HealthTipsWidget = ({ tips }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="LightBulbIcon" size={20} className="text-accent" />
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Consejos de Salud
        </h3>
      </div>
      <div className="space-y-3">
        {tips?.map((tip) => (
          <div key={tip?.id} className="flex items-start space-x-3 p-3 bg-muted/50 rounded-lg">
            <div className={`p-2 rounded-full ${tip?.iconBg} flex-shrink-0`}>
              <Icon name={tip?.icon} size={16} className={tip?.iconColor} />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-medium text-foreground mb-1">
                {tip?.title}
              </h4>
              <p className="text-xs text-muted-foreground">
                {tip?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

HealthTipsWidget.propTypes = {
  tips: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.number?.isRequired,
      title: PropTypes?.string?.isRequired,
      description: PropTypes?.string?.isRequired,
      icon: PropTypes?.string?.isRequired,
      iconBg: PropTypes?.string?.isRequired,
      iconColor: PropTypes?.string?.isRequired
    })
  )?.isRequired
};

export default HealthTipsWidget;