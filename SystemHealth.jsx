import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const SystemHealth = ({ metrics }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'excellent':
        return 'text-success bg-success/10';
      case 'good':
        return 'text-success bg-success/10';
      case 'warning':
        return 'text-warning bg-warning/10';
      case 'critical':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'excellent': case'good':
        return 'CheckCircleIcon';
      case 'warning':
        return 'ExclamationTriangleIcon';
      case 'critical':
        return 'XCircleIcon';
      default:
        return 'QuestionMarkCircleIcon';
    }
  };

  return (
    <div className="bg-card border border-border rounded-card p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Estado del Sistema
        </h3>
        <Icon name="ServerIcon" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-4">
        {metrics?.map((metric) => (
          <div key={metric?.id} className="flex items-center justify-between p-3 rounded-button border border-border">
            <div className="flex items-center space-x-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${getStatusColor(metric?.status)}`}>
                <Icon name={getStatusIcon(metric?.status)} size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {metric?.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {metric?.description}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-foreground">
                {metric?.value}
              </p>
              <p className="text-xs text-muted-foreground">
                {metric?.unit}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

SystemHealth.propTypes = {
  metrics: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired,
      name: PropTypes?.string?.isRequired,
      description: PropTypes?.string?.isRequired,
      value: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired,
      unit: PropTypes?.string?.isRequired,
      status: PropTypes?.oneOf(['excellent', 'good', 'warning', 'critical'])?.isRequired
    })
  )?.isRequired
};

export default SystemHealth;