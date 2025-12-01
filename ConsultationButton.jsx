'use client';

import React from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const ConsultationButton = ({ hasActiveChat = false, unreadCount = 0 }) => {
  return (
    <div className="fixed bottom-6 right-6 z-50 lg:relative lg:bottom-auto lg:right-auto lg:z-auto">
      <Link
        href="/patient-professional-chat"
        className="flex items-center space-x-3 bg-primary text-primary-foreground px-6 py-4 rounded-full shadow-lg hover:bg-primary/90 transition-all duration-200 hover:scale-105"
      >
        <div className="relative">
          <Icon name="ChatBubbleLeftRightIcon" size={24} />
          {unreadCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-error text-error-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </div>
        <div className="hidden lg:block">
          <p className="font-medium">
            {hasActiveChat ? 'Continuar Consulta' : 'Consultar Profesional'}
          </p>
          <p className="text-xs opacity-90">
            {hasActiveChat ? 'Tienes mensajes pendientes' : 'Habla con un especialista'}
          </p>
        </div>
      </Link>
    </div>
  );
};

ConsultationButton.propTypes = {
  hasActiveChat: PropTypes?.bool,
  unreadCount: PropTypes?.number
};

export default ConsultationButton;