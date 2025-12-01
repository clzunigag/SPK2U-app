import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const StatsCard = ({ title, value, change, changeType, icon, color = 'primary' }) => {
  const getColorClasses = () => {
    switch (color) {
      case 'success':
        return 'bg-success text-success-foreground';
      case 'warning':
        return 'bg-warning text-warning-foreground';
      case 'error':
        return 'bg-error text-error-foreground';
      default:
        return 'bg-primary text-primary-foreground';
    }
  };

  const getChangeColor = () => {
    return changeType === 'increase' ? 'text-success' : 'text-error';
  };

  return (
    <div className="bg-card border border-border rounded-card p-6 shadow-card">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold text-foreground mt-1">{value}</p>
          {change && (
            <div className="flex items-center mt-2">
              <Icon 
                name={changeType === 'increase' ? 'ArrowUpIcon' : 'ArrowDownIcon'} 
                size={16} 
                className={getChangeColor()}
              />
              <span className={`text-sm font-medium ml-1 ${getChangeColor()}`}>
                {change}
              </span>
              <span className="text-sm text-muted-foreground ml-1">vs mes anterior</span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getColorClasses()}`}>
          <Icon name={icon} size={24} />
        </div>
      </div>
    </div>
  );
};

StatsCard.propTypes = {
  title: PropTypes?.string?.isRequired,
  value: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired,
  change: PropTypes?.string,
  changeType: PropTypes?.oneOf(['increase', 'decrease']),
  icon: PropTypes?.string?.isRequired,
  color: PropTypes?.oneOf(['primary', 'success', 'warning', 'error'])
};

export default StatsCard;