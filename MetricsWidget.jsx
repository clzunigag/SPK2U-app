import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const MetricsWidget = ({ metrics }) => {
  const getMetricIcon = (type) => {
    switch (type) {
      case 'consultations': return 'ChatBubbleLeftRightIcon';
      case 'satisfaction': return 'StarIcon';
      case 'response': return 'ClockIcon';
      case 'patients': return 'UsersIcon';
      default: return 'ChartBarIcon';
    }
  };

  const getMetricColor = (type) => {
    switch (type) {
      case 'consultations': return 'text-primary bg-primary/10';
      case 'satisfaction': return 'text-warning bg-warning/10';
      case 'response': return 'text-accent bg-accent/10';
      case 'patients': return 'text-secondary bg-secondary/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics?.map((metric) => (
        <div
          key={metric?.id}
          className="bg-card rounded-card border border-border shadow-card p-6 hover:shadow-modal transition-shadow duration-200"
        >
          <div className="flex items-center justify-between">
            <div className={`p-3 rounded-card ${getMetricColor(metric?.type)}`}>
              <Icon name={getMetricIcon(metric?.type)} size={24} />
            </div>
            <div className="text-right">
              <div className="text-2xl font-heading font-bold text-foreground">
                {metric?.value}
              </div>
              <div className="text-sm text-muted-foreground">
                {metric?.unit}
              </div>
            </div>
          </div>
          
          <div className="mt-4">
            <h3 className="text-sm font-medium text-foreground mb-1">
              {metric?.title}
            </h3>
            <div className="flex items-center space-x-2">
              <div className={`flex items-center space-x-1 text-xs ${
                metric?.trend === 'up' ? 'text-success' : 
                metric?.trend === 'down' ? 'text-error' : 'text-muted-foreground'
              }`}>
                {metric?.trend === 'up' && <Icon name="ArrowUpIcon" size={12} />}
                {metric?.trend === 'down' && <Icon name="ArrowDownIcon" size={12} />}
                <span>{metric?.change}</span>
              </div>
              <span className="text-xs text-muted-foreground">vs. semana anterior</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

MetricsWidget.propTypes = {
  metrics: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      type: PropTypes?.oneOf(['consultations', 'satisfaction', 'response', 'patients'])?.isRequired,
      title: PropTypes?.string?.isRequired,
      value: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired,
      unit: PropTypes?.string?.isRequired,
      change: PropTypes?.string?.isRequired,
      trend: PropTypes?.oneOf(['up', 'down', 'stable'])?.isRequired
    })
  )?.isRequired
};

export default MetricsWidget;