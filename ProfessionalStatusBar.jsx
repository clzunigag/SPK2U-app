'use client';

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const ProfessionalStatusBar = ({ 
  professionalName, 
  currentStatus, 
  onStatusChange, 
  pendingCount, 
  activeChats 
}) => {
  const [showStatusMenu, setShowStatusMenu] = useState(false);

  const statusOptions = [
    {
      value: 'available',
      label: 'Disponible',
      color: 'text-success',
      bgColor: 'bg-success',
      description: 'Aceptando nuevas consultas'
    },
    {
      value: 'busy',
      label: 'Ocupado',
      color: 'text-warning',
      bgColor: 'bg-warning',
      description: 'Solo consultas urgentes'
    },
    {
      value: 'away',
      label: 'Ausente',
      color: 'text-muted-foreground',
      bgColor: 'bg-muted',
      description: 'Respuesta demorada'
    },
    {
      value: 'offline',
      label: 'Desconectado',
      color: 'text-error',
      bgColor: 'bg-error',
      description: 'No disponible'
    }
  ];

  const getCurrentStatusInfo = () => {
    return statusOptions?.find(status => status?.value === currentStatus) || statusOptions?.[0];
  };

  const handleStatusChange = (newStatus) => {
    onStatusChange(newStatus);
    setShowStatusMenu(false);
  };

  const currentStatusInfo = getCurrentStatusInfo();

  return (
    <div className="bg-card border-b border-border px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Icon name="UserIcon" size={20} className="text-primary-foreground" />
              </div>
              <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-card ${currentStatusInfo?.bgColor}`} />
            </div>
            
            <div>
              <h2 className="text-lg font-heading font-semibold text-foreground">
                Dr. {professionalName}
              </h2>
              <p className="text-sm text-muted-foreground">
                Especialista en Medicina General
              </p>
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowStatusMenu(!showStatusMenu)}
              className={`flex items-center space-x-2 px-3 py-2 rounded-button border border-border hover:bg-muted transition-colors duration-200 ${currentStatusInfo?.color}`}
            >
              <div className={`w-2 h-2 rounded-full ${currentStatusInfo?.bgColor}`} />
              <span className="text-sm font-medium">{currentStatusInfo?.label}</span>
              <Icon name="ChevronDownIcon" size={16} />
            </button>

            {showStatusMenu && (
              <div className="absolute top-full left-0 mt-2 w-64 bg-popover border border-border rounded-card shadow-modal z-1100">
                <div className="p-2">
                  {statusOptions?.map((status) => (
                    <button
                      key={status?.value}
                      onClick={() => handleStatusChange(status?.value)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-button text-left hover:bg-muted transition-colors duration-200 ${
                        currentStatus === status?.value ? 'bg-primary/10' : ''
                      }`}
                    >
                      <div className={`w-3 h-3 rounded-full ${status?.bgColor}`} />
                      <div className="flex-1">
                        <div className={`text-sm font-medium ${status?.color}`}>
                          {status?.label}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {status?.description}
                        </div>
                      </div>
                      {currentStatus === status?.value && (
                        <Icon name="CheckIcon" size={16} className="text-primary" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="ClockIcon" size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">Pendientes:</span>
              <span className="font-medium text-foreground">{pendingCount}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="ChatBubbleLeftRightIcon" size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">Activos:</span>
              <span className="font-medium text-foreground">{activeChats}</span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-button transition-colors duration-200">
              <Icon name="BellIcon" size={20} />
            </button>
            
            <button className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-button transition-colors duration-200">
              <Icon name="Cog6ToothIcon" size={20} />
            </button>
          </div>
        </div>
      </div>
      {currentStatus === 'offline' && (
        <div className="mt-3 p-3 bg-error/10 border border-error/20 rounded-card">
          <div className="flex items-center space-x-2">
            <Icon name="ExclamationTriangleIcon" size={16} className="text-error" />
            <span className="text-sm text-error font-medium">
              Estás desconectado. Los pacientes no podrán iniciar nuevas consultas.
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

ProfessionalStatusBar.propTypes = {
  professionalName: PropTypes?.string?.isRequired,
  currentStatus: PropTypes?.oneOf(['available', 'busy', 'away', 'offline'])?.isRequired,
  onStatusChange: PropTypes?.func?.isRequired,
  pendingCount: PropTypes?.number?.isRequired,
  activeChats: PropTypes?.number?.isRequired
};

export default ProfessionalStatusBar;