import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const MessageBubble = ({ message, isOwn, professional }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex max-w-xs lg:max-w-md ${isOwn ? 'flex-row-reverse' : 'flex-row'} items-end space-x-2`}>
        {!isOwn && (
          <div className="flex-shrink-0">
            <AppImage
              src={professional?.avatar}
              alt={professional?.avatarAlt}
              className="w-8 h-8 rounded-full object-cover"
            />
          </div>
        )}
        
        <div className={`relative px-4 py-2 rounded-2xl ${
          isOwn 
            ? 'bg-primary text-primary-foreground rounded-br-md' 
            : 'bg-muted text-foreground rounded-bl-md'
        }`}>
          {!isOwn && (
            <div className="flex items-center space-x-1 mb-1">
              <span className="text-xs font-medium">Dr. {professional?.name}</span>
              <Icon name="CheckBadgeIcon" size={12} className="text-primary" />
            </div>
          )}
          
          <p className="text-sm leading-relaxed">{message?.content}</p>
          
          {message?.attachment && (
            <div className="mt-2 p-2 bg-background/20 rounded-lg">
              <div className="flex items-center space-x-2">
                <Icon name="PaperClipIcon" size={16} />
                <span className="text-xs">{message?.attachment?.name}</span>
              </div>
            </div>
          )}
          
          <div className={`flex items-center justify-end space-x-1 mt-1 ${
            isOwn ? 'text-primary-foreground/70' : 'text-muted-foreground'
          }`}>
            <span className="text-xs">{formatTime(message?.timestamp)}</span>
            {isOwn && (
              <Icon 
                name={message?.status === 'read' ? 'CheckIcon' : 'ClockIcon'} 
                size={12} 
                className={message?.status === 'read' ? 'text-success' : ''} 
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

MessageBubble.propTypes = {
  message: PropTypes?.shape({
    id: PropTypes?.string?.isRequired,
    content: PropTypes?.string?.isRequired,
    timestamp: PropTypes?.string?.isRequired,
    status: PropTypes?.oneOf(['sent', 'delivered', 'read'])?.isRequired,
    attachment: PropTypes?.shape({
      name: PropTypes?.string?.isRequired,
      url: PropTypes?.string?.isRequired
    })
  })?.isRequired,
  isOwn: PropTypes?.bool?.isRequired,
  professional: PropTypes?.shape({
    name: PropTypes?.string?.isRequired,
    avatar: PropTypes?.string?.isRequired,
    avatarAlt: PropTypes?.string?.isRequired
  })?.isRequired
};

export default MessageBubble;