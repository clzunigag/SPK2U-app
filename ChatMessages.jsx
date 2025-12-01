import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const ChatMessages = ({ messages, currentUser }) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleTimeString('es-ES', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const formatDate = (timestamp) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday?.setDate(yesterday?.getDate() - 1);

    if (date?.toDateString() === today?.toDateString()) {
      return 'Hoy';
    } else if (date?.toDateString() === yesterday?.toDateString()) {
      return 'Ayer';
    } else {
      return date?.toLocaleDateString('es-ES', { 
        day: 'numeric', 
        month: 'short' 
      });
    }
  };

  const groupMessagesByDate = (messages) => {
    const groups = {};
    messages?.forEach(message => {
      const dateKey = formatDate(message?.timestamp);
      if (!groups?.[dateKey]) {
        groups[dateKey] = [];
      }
      groups?.[dateKey]?.push(message);
    });
    return groups;
  };

  const messageGroups = groupMessagesByDate(messages);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {Object.entries(messageGroups)?.map(([date, dateMessages]) => (
        <div key={date}>
          <div className="flex justify-center mb-4">
            <span className="bg-muted text-muted-foreground text-sm px-3 py-1 rounded-full">
              {date}
            </span>
          </div>
          
          {dateMessages?.map((message) => (
            <div
              key={message?.id}
              className={`flex items-start space-x-3 mb-4 ${
                message?.sender === currentUser ? 'flex-row-reverse space-x-reverse' : ''
              }`}
            >
              <div className="flex-shrink-0">
                <AppImage
                  src={message?.avatar}
                  alt={message?.avatarAlt}
                  className="w-8 h-8 rounded-full object-cover"
                />
              </div>
              
              <div className={`max-w-xs lg:max-w-md ${
                message?.sender === currentUser ? 'text-right' : 'text-left'
              }`}>
                <div className={`rounded-card p-3 ${
                  message?.sender === currentUser
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card border border-border text-foreground'
                }`}>
                  {message?.type === 'text' && (
                    <p className="text-sm whitespace-pre-wrap">{message?.content}</p>
                  )}
                  
                  {message?.type === 'image' && (
                    <div className="space-y-2">
                      <AppImage
                        src={message?.imageUrl}
                        alt={message?.imageAlt}
                        className="rounded-card max-w-full h-auto"
                      />
                      {message?.content && (
                        <p className="text-sm">{message?.content}</p>
                      )}
                    </div>
                  )}
                  
                  {message?.type === 'file' && (
                    <div className="flex items-center space-x-2">
                      <Icon name="DocumentIcon" size={20} />
                      <div>
                        <p className="text-sm font-medium">{message?.fileName}</p>
                        <p className="text-xs opacity-75">{message?.fileSize}</p>
                      </div>
                    </div>
                  )}
                  
                  {message?.type === 'prescription' && (
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <Icon name="ClipboardDocumentListIcon" size={16} />
                        <span className="text-sm font-medium">Receta Médica</span>
                      </div>
                      <div className="bg-black/10 rounded p-2 text-sm">
                        <p><strong>Medicamento:</strong> {message?.medication}</p>
                        <p><strong>Dosis:</strong> {message?.dosage}</p>
                        <p><strong>Frecuencia:</strong> {message?.frequency}</p>
                        <p><strong>Duración:</strong> {message?.duration}</p>
                      </div>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-2 mt-1">
                  <span className="text-xs text-muted-foreground">
                    {formatTime(message?.timestamp)}
                  </span>
                  {message?.sender === currentUser && (
                    <Icon 
                      name={message?.read ? "CheckIcon" : "ClockIcon"} 
                      size={12} 
                      className={message?.read ? "text-success" : "text-muted-foreground"} 
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ))}
      {messages?.length === 0 && (
        <div className="flex flex-col items-center justify-center h-full text-center">
          <Icon name="ChatBubbleLeftRightIcon" size={48} className="text-muted-foreground mb-4" />
          <h3 className="text-lg font-heading font-medium text-foreground mb-2">
            No hay mensajes aún
          </h3>
          <p className="text-muted-foreground">
            Inicia la conversación con tu paciente
          </p>
        </div>
      )}
    </div>
  );
};

ChatMessages.propTypes = {
  messages: PropTypes?.arrayOf(PropTypes?.shape({
    id: PropTypes?.string?.isRequired,
    sender: PropTypes?.string?.isRequired,
    content: PropTypes?.string,
    type: PropTypes?.oneOf(['text', 'image', 'file', 'prescription'])?.isRequired,
    timestamp: PropTypes?.string?.isRequired,
    avatar: PropTypes?.string?.isRequired,
    avatarAlt: PropTypes?.string?.isRequired,
    read: PropTypes?.bool,
    imageUrl: PropTypes?.string,
    imageAlt: PropTypes?.string,
    fileName: PropTypes?.string,
    fileSize: PropTypes?.string,
    medication: PropTypes?.string,
    dosage: PropTypes?.string,
    frequency: PropTypes?.string,
    duration: PropTypes?.string
  }))?.isRequired,
  currentUser: PropTypes?.string?.isRequired
};

export default ChatMessages;