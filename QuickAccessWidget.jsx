import React from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const QuickAccessWidget = ({ title, items }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
        {title}
      </h3>
      <div className="space-y-3">
        {items?.map((item) => (
          <Link
            key={item?.id}
            href={item?.link}
            className="flex items-center justify-between p-3 rounded-lg hover:bg-muted transition-colors duration-200"
          >
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-lg ${item?.iconBg}`}>
                <Icon name={item?.icon} size={16} className={item?.iconColor} />
              </div>
              <div>
                <p className="text-sm font-medium text-foreground">
                  {item?.title}
                </p>
                <p className="text-xs text-muted-foreground">
                  {item?.subtitle}
                </p>
              </div>
            </div>
            
            {item?.badge && (
              <span className="bg-error text-error-foreground text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                {item?.badge}
              </span>
            )}
            
            <Icon name="ChevronRightIcon" size={16} className="text-muted-foreground" />
          </Link>
        ))}
      </div>
    </div>
  );
};

QuickAccessWidget.propTypes = {
  title: PropTypes?.string?.isRequired,
  items: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.number?.isRequired,
      title: PropTypes?.string?.isRequired,
      subtitle: PropTypes?.string?.isRequired,
      icon: PropTypes?.string?.isRequired,
      iconBg: PropTypes?.string?.isRequired,
      iconColor: PropTypes?.string?.isRequired,
      link: PropTypes?.string?.isRequired,
      badge: PropTypes?.number
    })
  )?.isRequired
};

export default QuickAccessWidget;