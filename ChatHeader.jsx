import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const ChatHeader = ({ professional, isOnline, lastSeen }) => {
  return (
    <div className="bg-card border-b border-border p-4 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="relative">
          <AppImage
            src={professional?.avatar}
            alt={professional?.avatarAlt}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card ${
            isOnline ? 'bg-success' : 'bg-muted-foreground'
          }`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h2 className="text-lg font-heading font-semibold text-foreground">
              Dr. {professional?.name}
            </h2>
            <Icon name="CheckBadgeIcon" size={20} className="text-primary" />
          </div>
          <p className="text-sm text-muted-foreground">{professional?.specialization}</p>
          <div className="flex items-center space-x-2 mt-1">
            <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-success' : 'bg-muted-foreground'}`} />
            <span className="text-xs text-muted-foreground">
              {isOnline ? 'En línea' : `Última vez: ${lastSeen}`}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <button className="p-2 rounded-button text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200">
          <Icon name="PhoneIcon" size={20} />
        </button>
        <button className="p-2 rounded-button text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200">
          <Icon name="VideoCameraIcon" size={20} />
        </button>
        <button className="p-2 rounded-button text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200">
          <Icon name="InformationCircleIcon" size={20} />
        </button>
      </div>
    </div>
  );
};

ChatHeader.propTypes = {
  professional: PropTypes?.shape({
    name: PropTypes?.string?.isRequired,
    specialization: PropTypes?.string?.isRequired,
    avatar: PropTypes?.string?.isRequired,
    avatarAlt: PropTypes?.string?.isRequired
  })?.isRequired,
  isOnline: PropTypes?.bool?.isRequired,
  lastSeen: PropTypes?.string?.isRequired
};

export default ChatHeader;