'use client';

import React, { useState, useRef } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const MessageInput = ({ onSendMessage, onAttachFile, disabled = false }) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const fileInputRef = useRef(null);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
      setIsTyping(false);
    }
  };

  const handleInputChange = (e) => {
    setMessage(e?.target?.value);
    setIsTyping(e?.target?.value?.length > 0);
  };

  const handleFileSelect = (e) => {
    const file = e?.target?.files?.[0];
    if (file) {
      onAttachFile(file);
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="bg-card border-t border-border p-4">
      <form onSubmit={handleSubmit} className="flex items-end space-x-3">
        <div className="flex-1">
          <div className="relative">
            <textarea
              value={message}
              onChange={handleInputChange}
              onKeyPress={handleKeyPress}
              placeholder="Escribe tu mensaje aquí..."
              disabled={disabled}
              className="w-full px-4 py-3 pr-12 bg-background border border-border rounded-2xl text-sm text-foreground placeholder-muted-foreground resize-none focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
              rows={1}
              style={{ minHeight: '44px', maxHeight: '120px' }}
            />
            
            <div className="absolute right-2 bottom-2 flex items-center space-x-1">
              <button
                type="button"
                onClick={() => fileInputRef?.current?.click()}
                disabled={disabled}
                className="p-1 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Icon name="PaperClipIcon" size={18} />
              </button>
              
              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileSelect}
                accept="image/*,.pdf,.doc,.docx"
                className="hidden"
              />
            </div>
          </div>
          
          {isTyping && (
            <p className="text-xs text-muted-foreground mt-1 ml-4">
              Escribiendo...
            </p>
          )}
        </div>
        
        <button
          type="submit"
          disabled={!message?.trim() || disabled}
          className="flex-shrink-0 w-11 h-11 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Icon name="PaperAirplaneIcon" size={20} />
        </button>
      </form>
      <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
        <span>Presiona Enter para enviar, Shift+Enter para nueva línea</span>
        <span>Tiempo de respuesta estimado: 5-10 min</span>
      </div>
    </div>
  );
};

MessageInput.propTypes = {
  onSendMessage: PropTypes?.func?.isRequired,
  onAttachFile: PropTypes?.func?.isRequired,
  disabled: PropTypes?.bool
};

export default MessageInput;