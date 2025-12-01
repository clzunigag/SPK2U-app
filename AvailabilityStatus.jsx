'use client';

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const AvailabilityStatus = ({ initialStatus, onStatusChange }) => {
  const [status, setStatus] = useState(initialStatus);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const statusOptions = [
    { 
      value: 'available', 
      label: 'Disponible', 
      color: 'text-success bg-success/10 border-success/20',
      icon: 'CheckCircleIcon'
    },
    { 
      value: 'busy', 
      label: 'Ocupado', 
      color: 'text-warning bg-warning/10 border-warning/20',
      icon: 'ClockIcon'
    },
    { 
      value: 'away', 
      label: 'Ausente', 
      color: 'text-error bg-error/10 border-error/20',
      icon: 'XCircleIcon'
    },
    { 
      value: 'offline', 
      label: 'Desconectado', 
      color: 'text-muted-foreground bg-muted border-border',
      icon: 'MinusCircleIcon'
    }
  ];

  const currentStatus = statusOptions?.find(option => option?.value === status);

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    setIsDropdownOpen(false);
    onStatusChange(newStatus);
  };

  return (
    <div className="bg-card rounded-card border border-border shadow-card p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-heading font-semibold text-foreground">
          Estado de Disponibilidad
        </h2>
        <Icon name="UserCircleIcon" size={20} className="text-muted-foreground" />
      </div>
      <div className="relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className={`w-full flex items-center justify-between p-3 rounded-card border ${currentStatus?.color} hover:opacity-80 transition-opacity duration-200`}
        >
          <div className="flex items-center space-x-3">
            <Icon name={currentStatus?.icon} size={20} />
            <span className="font-medium">{currentStatus?.label}</span>
          </div>
          <Icon 
            name={isDropdownOpen ? "ChevronUpIcon" : "ChevronDownIcon"} 
            size={16} 
          />
        </button>
        
        {isDropdownOpen && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-popover border border-border rounded-card shadow-modal z-50">
            <div className="py-2">
              {statusOptions?.map((option) => (
                <button
                  key={option?.value}
                  onClick={() => handleStatusChange(option?.value)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-muted transition-colors duration-200 ${
                    status === option?.value ? 'bg-muted' : ''
                  }`}
                >
                  <Icon name={option?.icon} size={20} className={option?.color?.split(' ')?.[0]} />
                  <span className="font-medium text-popover-foreground">
                    {option?.label}
                  </span>
                  {status === option?.value && (
                    <Icon name="CheckIcon" size={16} className="text-primary ml-auto" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="mt-4 p-3 bg-background rounded-card">
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="InformationCircleIcon" size={16} />
          <span>
            {status === 'available' && 'Los pacientes pueden iniciar nuevas consultas'}
            {status === 'busy' && 'Solo consultas urgentes serán notificadas'}
            {status === 'away' && 'Las consultas se pondrán en cola'}
            {status === 'offline' && 'No recibirás nuevas consultas'}
          </span>
        </div>
      </div>
    </div>
  );
};

AvailabilityStatus.propTypes = {
  initialStatus: PropTypes?.oneOf(['available', 'busy', 'away', 'offline'])?.isRequired,
  onStatusChange: PropTypes?.func?.isRequired
};

export default AvailabilityStatus;