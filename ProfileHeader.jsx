import React from 'react';
import PropTypes from 'prop-types';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const ProfileHeader = ({ user, onImageUpload }) => {
  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
        {/* Profile Image */}
        <div className="relative group">
          <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-primary/20">
            <AppImage
              src={user?.profileImage}
              alt={user?.profileImageAlt}
              className="w-full h-full object-cover"
            />
          </div>
          <button
            onClick={onImageUpload}
            className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <Icon name="CameraIcon" size={24} className="text-white" />
          </button>
        </div>

        {/* User Info */}
        <div className="flex-1 text-center sm:text-left">
          <h1 className="text-2xl font-heading font-semibold text-foreground mb-2">
            {user?.name}
          </h1>
          <p className="text-muted-foreground mb-2">{user?.email}</p>
          <div className="flex flex-wrap justify-center sm:justify-start gap-2">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary/10 text-primary">
              <Icon name="UserIcon" size={16} className="mr-1" />
              {user?.gender}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-accent/10 text-accent">
              <Icon name="CalendarIcon" size={16} className="mr-1" />
              {user?.age} años
            </span>
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex flex-col items-center sm:items-end space-y-2">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-success/10 text-success">
            <Icon name="CheckCircleIcon" size={16} className="mr-1" />
            Perfil Activo
          </span>
          <p className="text-xs text-muted-foreground">
            Última actualización: {user?.lastUpdated}
          </p>
        </div>
      </div>
    </div>
  );
};

ProfileHeader.propTypes = {
  user: PropTypes?.shape({
    name: PropTypes?.string?.isRequired,
    email: PropTypes?.string?.isRequired,
    profileImage: PropTypes?.string?.isRequired,
    profileImageAlt: PropTypes?.string?.isRequired,
    gender: PropTypes?.string?.isRequired,
    age: PropTypes?.number?.isRequired,
    lastUpdated: PropTypes?.string?.isRequired
  })?.isRequired,
  onImageUpload: PropTypes?.func?.isRequired
};

export default ProfileHeader;