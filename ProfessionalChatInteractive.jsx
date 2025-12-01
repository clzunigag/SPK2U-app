'use client';

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Header from '@/components/common/Header';
import PatientQueueSidebar from './PatientQueueSidebar';
import PatientProfileCard from './PatientProfileCard';
import ChatMessages from './ChatMessages';
import MessageComposer from './MessageComposer';
import ProfessionalStatusBar from './ProfessionalStatusBar';
import Icon from '@/components/ui/AppIcon';

const ProfessionalChatInteractive = ({ initialData }) => {
  const [selectedPatientId, setSelectedPatientId] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [professionalStatus, setProfessionalStatus] = useState('available');
  const [messages, setMessages] = useState(initialData?.messages);
  const [patients, setPatients] = useState(initialData?.patients);

  const selectedPatient = patients?.find(p => p?.id === selectedPatientId);
  const selectedPatientMessages = messages?.filter(m => m?.patientId === selectedPatientId);

  const handlePatientSelect = (patientId) => {
    setSelectedPatientId(patientId);
    // Mark messages as read
    setMessages(prev => prev?.map(msg => 
      msg?.patientId === patientId ? { ...msg, read: true } : msg
    ));
    // Update unread count
    setPatients(prev => prev?.map(patient => 
      patient?.id === patientId ? { ...patient, unreadCount: 0 } : patient
    ));
  };

  const handleSendMessage = (messageData) => {
    const newMessage = {
      id: `msg_${Date.now()}`,
      sender: 'professional',
      patientId: messageData?.patientId,
      type: messageData?.type,
      content: messageData?.content,
      timestamp: new Date()?.toISOString(),
      avatar: '/assets/images/doctor-avatar.jpg',
      avatarAlt: 'Professional avatar showing confident medical doctor in white coat',
      read: false,
      ...messageData
    };

    setMessages(prev => [...prev, newMessage]);

    // Update last message in patient list
    setPatients(prev => prev?.map(patient => 
      patient?.id === messageData?.patientId 
        ? { 
            ...patient, 
            lastMessage: messageData?.type === 'text' ? messageData?.content : 'Archivo adjunto',
            lastMessageTime: 'Ahora'
          }
        : patient
    ));
  };

  const handleStatusChange = (newStatus) => {
    setProfessionalStatus(newStatus);
  };

  const pendingCount = patients?.reduce((sum, patient) => sum + patient?.unreadCount, 0);
  const activeChats = patients?.filter(patient => patient?.status === 'online')?.length;

  return (
    <div className="min-h-screen bg-background">
      <Header 
        userRole="professional" 
        isAuthenticated={true} 
        userName="Dr. García"
        notificationCount={pendingCount}
      />
      <div className="flex h-[calc(100vh-4rem)]">
        <PatientQueueSidebar
          patients={patients}
          selectedPatientId={selectedPatientId}
          onPatientSelect={handlePatientSelect}
          isCollapsed={sidebarCollapsed}
        />
        
        <div className="flex-1 flex flex-col">
          <ProfessionalStatusBar
            professionalName="García"
            currentStatus={professionalStatus}
            onStatusChange={handleStatusChange}
            pendingCount={pendingCount}
            activeChats={activeChats}
          />
          
          <div className="flex-1 flex">
            <div className="flex-1 flex flex-col">
              {selectedPatient ? (
                <>
                  <div className="flex items-center justify-between p-4 border-b border-border bg-card">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-heading font-semibold text-foreground">
                        Conversación con {selectedPatient?.name}
                      </h3>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        selectedPatient?.status === 'online' ?'bg-success text-success-foreground' :'bg-muted text-muted-foreground'
                      }`}>
                        {selectedPatient?.status === 'online' ? 'En línea' : 'Desconectado'}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-button transition-colors duration-200">
                        <Icon name="PhoneIcon" size={20} />
                      </button>
                      <button className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-button transition-colors duration-200">
                        <Icon name="VideoCameraIcon" size={20} />
                      </button>
                      <button 
                        onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                        className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-button transition-colors duration-200 lg:hidden"
                      >
                        <Icon name="Bars3Icon" size={20} />
                      </button>
                    </div>
                  </div>
                  
                  <ChatMessages 
                    messages={selectedPatientMessages}
                    currentUser="professional"
                  />
                  
                  <MessageComposer
                    onSendMessage={handleSendMessage}
                    selectedPatient={selectedPatientId}
                  />
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center bg-muted/30">
                  <div className="text-center">
                    <Icon name="ChatBubbleLeftRightIcon" size={64} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                      Selecciona un paciente
                    </h3>
                    <p className="text-muted-foreground">
                      Elige una conversación de la lista para comenzar a responder
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            {selectedPatient && (
              <div className="w-80 border-l border-border bg-background p-4 overflow-y-auto">
                <PatientProfileCard patient={selectedPatient} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

ProfessionalChatInteractive.propTypes = {
  initialData: PropTypes?.shape({
    patients: PropTypes?.array?.isRequired,
    messages: PropTypes?.array?.isRequired
  })?.isRequired
};

export default ProfessionalChatInteractive;