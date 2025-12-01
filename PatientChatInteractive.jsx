'use client';

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Header from '@/components/common/Header';
import ChatHeader from './ChatHeader';
import ChatMessages from './ChatMessages';
import MessageInput from './MessageInput';
import QuickResponses from './QuickResponses';
import ChatSidebar from './ChatSidebar';
import Icon from '@/components/ui/AppIcon';


const PatientChatInteractive = ({ initialData }) => {
  const [messages, setMessages] = useState(initialData?.messages);
  const [isOnline, setIsOnline] = useState(initialData?.professional?.isOnline);
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);
  const [isTyping, setIsTyping] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate professional coming online/offline
      if (Math.random() > 0.8) {
        setIsOnline(prev => !prev);
      }
      
      // Simulate typing indicator
      if (Math.random() > 0.9 && isOnline) {
        setIsTyping(true);
        setTimeout(() => setIsTyping(false), 3000);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [isOnline]);

  const handleSendMessage = (content) => {
    const newMessage = {
      id: `msg_${Date.now()}`,
      content,
      senderId: initialData?.currentUserId,
      timestamp: new Date()?.toISOString(),
      status: 'sent'
    };

    setMessages(prev => [...prev, newMessage]);

    // Simulate message delivery and read status
    setTimeout(() => {
      setMessages(prev => 
        prev?.map(msg => 
          msg?.id === newMessage?.id 
            ? { ...msg, status: 'delivered' }
            : msg
        )
      );
    }, 1000);

    setTimeout(() => {
      setMessages(prev => 
        prev?.map(msg => 
          msg?.id === newMessage?.id 
            ? { ...msg, status: 'read' }
            : msg
        )
      );
    }, 3000);

    // Simulate professional response (if online)
    if (isOnline && Math.random() > 0.3) {
      setTimeout(() => {
        const responses = [
          "Gracias por tu consulta. Revisaré tu información y te responderé en breve.",
          "Entiendo tu preocupación. ¿Podrías proporcionar más detalles sobre los síntomas?",
          "Basándome en lo que describes, te recomiendo que programemos una cita para evaluación.",
          "Es importante que sigas las indicaciones que te di anteriormente. ¿Has notado alguna mejoría?",
          "Te enviaré algunas recomendaciones por escrito. Mantente atento a los mensajes."
        ];
        
        const professionalMessage = {
          id: `msg_prof_${Date.now()}`,
          content: responses?.[Math.floor(Math.random() * responses?.length)],
          senderId: initialData?.professional?.id,
          timestamp: new Date()?.toISOString(),
          status: 'delivered'
        };
        
        setMessages(prev => [...prev, professionalMessage]);
      }, 5000 + Math.random() * 10000);
    }
  };

  const handleAttachFile = (file) => {
    const newMessage = {
      id: `msg_${Date.now()}`,
      content: `Archivo adjunto: ${file?.name}`,
      senderId: initialData?.currentUserId,
      timestamp: new Date()?.toISOString(),
      status: 'sent',
      attachment: {
        name: file?.name,
        url: URL.createObjectURL(file)
      }
    };

    setMessages(prev => [...prev, newMessage]);
  };

  const handleQuickResponse = (text) => {
    handleSendMessage(text);
  };

  const toggleSidebar = () => {
    setIsSidebarVisible(prev => !prev);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        userRole="patient" 
        isAuthenticated={true} 
        userName={initialData?.currentUser?.name}
        notificationCount={2}
      />
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col">
          <ChatHeader
            professional={initialData?.professional}
            isOnline={isOnline}
            lastSeen={initialData?.professional?.lastSeen}
          />
          
          <div className="flex-1 flex flex-col relative">
            <ChatMessages
              messages={messages}
              professional={initialData?.professional}
              currentUserId={initialData?.currentUserId}
            />
            
            {isTyping && (
              <div className="px-4 py-2 bg-muted/50 border-t border-border">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Dr. {initialData?.professional?.name} está escribiendo...
                  </span>
                </div>
              </div>
            )}
            
            <QuickResponses
              responses={initialData?.quickResponses}
              onSelect={handleQuickResponse}
            />
            
            <MessageInput
              onSendMessage={handleSendMessage}
              onAttachFile={handleAttachFile}
              disabled={!isOnline}
            />
          </div>
        </div>
        
        {/* Sidebar */}
        <ChatSidebar
          professional={initialData?.professional}
          consultationInfo={initialData?.consultationInfo}
          isVisible={isSidebarVisible}
          onClose={() => setIsSidebarVisible(false)}
        />
      </div>
      {/* Mobile Sidebar Toggle */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden fixed bottom-4 right-4 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg flex items-center justify-center z-50"
      >
        <Icon name="InformationCircleIcon" size={24} />
      </button>
    </div>
  );
};

PatientChatInteractive.propTypes = {
  initialData: PropTypes?.shape({
    currentUserId: PropTypes?.string?.isRequired,
    currentUser: PropTypes?.shape({
      name: PropTypes?.string?.isRequired
    })?.isRequired,
    professional: PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      name: PropTypes?.string?.isRequired,
      specialization: PropTypes?.string?.isRequired,
      avatar: PropTypes?.string?.isRequired,
      avatarAlt: PropTypes?.string?.isRequired,
      isOnline: PropTypes?.bool?.isRequired,
      lastSeen: PropTypes?.string?.isRequired,
      rating: PropTypes?.number?.isRequired,
      reviews: PropTypes?.number?.isRequired,
      experience: PropTypes?.number?.isRequired
    })?.isRequired,
    messages: PropTypes?.arrayOf(
      PropTypes?.shape({
        id: PropTypes?.string?.isRequired,
        content: PropTypes?.string?.isRequired,
        senderId: PropTypes?.string?.isRequired,
        timestamp: PropTypes?.string?.isRequired,
        status: PropTypes?.oneOf(['sent', 'delivered', 'read'])?.isRequired
      })
    )?.isRequired,
    quickResponses: PropTypes?.arrayOf(
      PropTypes?.shape({
        id: PropTypes?.string?.isRequired,
        text: PropTypes?.string?.isRequired
      })
    )?.isRequired,
    consultationInfo: PropTypes?.shape({
      date: PropTypes?.string?.isRequired,
      duration: PropTypes?.string?.isRequired,
      type: PropTypes?.string?.isRequired,
      previousInteractions: PropTypes?.arrayOf(
        PropTypes?.shape({
          id: PropTypes?.string?.isRequired,
          date: PropTypes?.string?.isRequired,
          type: PropTypes?.string?.isRequired,
          summary: PropTypes?.string?.isRequired
        })
      )?.isRequired
    })?.isRequired
  })?.isRequired
};

export default PatientChatInteractive;