'use client';

import React from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const QuickActions = ({ actions, onActionClick }) => {
  const getActionIcon = (type) => {
    switch (type) {
      case 'chat': return 'ChatBubbleLeftRightIcon';
      case 'history': return 'DocumentTextIcon';
      case 'schedule': return 'CalendarIcon';
      case 'resources': return 'BookOpenIcon';
      case 'templates': return 'DocumentDuplicateIcon';
      case 'settings': return 'Cog6ToothIcon';
      default: return 'PlusIcon';
    }
  };

  const getActionColor = (type) => {
    switch (type) {
      case 'chat': return 'text-primary bg-primary/10 hover:bg-primary/20 border-primary/20';
      case 'history': return 'text-accent bg-accent/10 hover:bg-accent/20 border-accent/20';
      case 'schedule': return 'text-warning bg-warning/10 hover:bg-warning/20 border-warning/20';
      case 'resources': return 'text-secondary bg-secondary/10 hover:bg-secondary/20 border-secondary/20';
      default: return 'text-muted-foreground bg-muted hover:bg-muted/80 border-border';
    }
  };

  const handleActionClick = (action) => {
    if (action?.onClick) {
      onActionClick(action?.type);
    }
  };

  return (
    <div className="bg-card rounded-card border border-border shadow-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-heading font-semibold text-foreground">
          Acciones Rápidas
        </h2>
        <Icon name="BoltIcon" size={20} className="text-muted-foreground" />
      </div>
      <div className="grid grid-cols-2 gap-4">
        {actions?.map((action) => {
          const ActionComponent = action?.href ? Link : 'button';
          const actionProps = action?.href 
            ? { href: action?.href }
            : { onClick: () => handleActionClick(action) };

          return (
            <ActionComponent
              key={action?.id}
              {...actionProps}
              className={`flex flex-col items-center justify-center p-4 rounded-card border transition-all duration-200 ${getActionColor(action?.type)}`}
            >
              <div className="mb-3">
                <Icon name={getActionIcon(action?.type)} size={24} />
              </div>
              <span className="text-sm font-medium text-center">
                {action?.label}
              </span>
              {action?.badge && (
                <span className="mt-2 bg-error text-error-foreground text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                  {action?.badge}
                </span>
              )}
            </ActionComponent>
          );
        })}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Herramientas disponibles</span>
          <Link 
            href="/professional-tools"
            className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
          >
            Ver todas
          </Link>
        </div>
      </div>
    </div>
  );
};

QuickActions.propTypes = {
  actions: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      type: PropTypes?.oneOf(['chat', 'history', 'schedule', 'resources', 'templates', 'settings'])?.isRequired,
      label: PropTypes?.string?.isRequired,
      href: PropTypes?.string,
      onClick: PropTypes?.bool,
      badge: PropTypes?.number
    })
  )?.isRequired,
  onActionClick: PropTypes?.func?.isRequired
};

export default QuickActions;