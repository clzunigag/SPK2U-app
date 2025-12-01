'use client';

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const UserStatusFeed = ({ statusUpdates = [] }) => {
  const [updates, setUpdates] = useState(statusUpdates);
  const [isLoading, setIsLoading] = useState(false);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const postTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - postTime) / 60000);
    
    if (diffInMinutes < 1) return 'Ahora mismo';
    if (diffInMinutes < 60) return `hace ${diffInMinutes} min`;
    if (diffInMinutes < 1440) return `hace ${Math.floor(diffInMinutes / 60)} h`;
    return `hace ${Math.floor(diffInMinutes / 1440)} días`;
  };

  const getStatusIcon = (type) => {
    const icons = {
      wellness: { name: 'HeartIcon', color: 'text-pink-500', bg: 'bg-pink-50' },
      exercise: { name: 'FireIcon', color: 'text-orange-500', bg: 'bg-orange-50' },
      nutrition: { name: 'BeakerIcon', color: 'text-green-500', bg: 'bg-green-50' },
      mental_health: { name: 'SparklesIcon', color: 'text-purple-500', bg: 'bg-purple-50' },
      achievement: { name: 'TrophyIcon', color: 'text-yellow-500', bg: 'bg-yellow-50' },
      general: { name: 'ChatBubbleLeftRightIcon', color: 'text-blue-500', bg: 'bg-blue-50' }
    };
    return icons?.[type] || icons?.general;
  };

  const loadMoreUpdates = () => {
    setIsLoading(true);
    // Simulate loading more updates
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  const handleLike = (updateId) => {
    setUpdates(prev => 
      prev?.map(update => 
        update?.id === updateId 
          ? { ...update, likes: update?.likes + 1, isLiked: !update?.isLiked }
          : update
      )
    );
  };

  return (
    <div className="bg-gradient-to-br from-white to-blue-50/30 rounded-2xl border border-blue-100/50 shadow-sm p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
          <Icon name="UsersIcon" size={20} className="text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-800">Comunidad HealthConnect</h3>
          <p className="text-sm text-gray-600">Actualizaciones de nuestra comunidad</p>
        </div>
      </div>
      <div className="space-y-4 max-h-96 overflow-y-auto">
        {updates?.map((update) => {
          const statusIcon = getStatusIcon(update?.type);
          return (
            <div key={update?.id} className="bg-white/80 backdrop-blur rounded-xl p-4 border border-gray-100/50 hover:shadow-md transition-all duration-200">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold">
                    {update?.user?.name?.charAt(0)?.toUpperCase()}
                  </div>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="text-sm font-medium text-gray-900 truncate">
                      {update?.user?.name}
                    </h4>
                    <div className={`w-6 h-6 rounded-full ${statusIcon?.bg} flex items-center justify-center`}>
                      <Icon name={statusIcon?.name} size={14} className={statusIcon?.color} />
                    </div>
                    <span className="text-xs text-gray-500 flex-shrink-0">
                      {formatTimeAgo(update?.timestamp)}
                    </span>
                  </div>
                  
                  <p className="text-sm text-gray-700 mb-3 leading-relaxed">
                    {update?.content}
                  </p>
                  
                  {update?.image && (
                    <div className="mb-3 rounded-lg overflow-hidden">
                      <img 
                        src={update?.image} 
                        alt={update?.imageAlt}
                        className="w-full h-32 object-cover"
                      />
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <button 
                      onClick={() => handleLike(update?.id)}
                      className={`flex items-center space-x-1 transition-colors ${
                        update?.isLiked ? 'text-pink-500' : 'hover:text-pink-500'
                      }`}
                    >
                      <Icon 
                        name="HeartIcon" 
                        size={14} 
                        className={update?.isLiked ? 'fill-current' : ''} 
                      />
                      <span>{update?.likes}</span>
                    </button>
                    <button className="flex items-center space-x-1 hover:text-blue-500 transition-colors">
                      <Icon name="ChatBubbleLeftIcon" size={14} />
                      <span>{update?.comments || 0}</span>
                    </button>
                    <button className="flex items-center space-x-1 hover:text-green-500 transition-colors">
                      <Icon name="ShareIcon" size={14} />
                      <span>Compartir</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      {updates?.length > 0 && (
        <div className="mt-4 text-center">
          <button
            onClick={loadMoreUpdates}
            disabled={isLoading}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Icon name="ArrowPathIcon" size={16} className="animate-spin" />
                <span>Cargando...</span>
              </>
            ) : (
              <>
                <span>Ver más actualizaciones</span>
                <Icon name="ChevronDownIcon" size={16} />
              </>
            )}
          </button>
        </div>
      )}
      {updates?.length === 0 && (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="UsersIcon" size={24} className="text-white" />
          </div>
          <h4 className="text-lg font-medium text-gray-800 mb-2">
            ¡Sé el primero en compartir!
          </h4>
          <p className="text-gray-600 text-sm">
            Comparte tu progreso y motiva a otros en la comunidad
          </p>
        </div>
      )}
    </div>
  );
};

UserStatusFeed.propTypes = {
  statusUpdates: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.number?.isRequired,
      user: PropTypes?.shape({
        name: PropTypes?.string?.isRequired,
        avatar: PropTypes?.string
      })?.isRequired,
      content: PropTypes?.string?.isRequired,
      type: PropTypes?.string?.isRequired,
      timestamp: PropTypes?.string?.isRequired,
      likes: PropTypes?.number?.isRequired,
      isLiked: PropTypes?.bool?.isRequired,
      comments: PropTypes?.number,
      image: PropTypes?.string,
      imageAlt: PropTypes?.string
    })
  )
};

export default UserStatusFeed;