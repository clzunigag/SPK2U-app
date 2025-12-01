'use client';

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const HealthInterestsSection = ({ interests, onSave }) => {
  const [selectedInterests, setSelectedInterests] = useState(interests?.selected);
  const [isEditing, setIsEditing] = useState(false);

  const availableInterests = [
    { id: 'nutrition', label: 'Nutrición', icon: 'HeartIcon', color: 'text-red-600' },
    { id: 'fitness', label: 'Fitness y Ejercicio', icon: 'BoltIcon', color: 'text-orange-600' },
    { id: 'mental-health', label: 'Salud Mental', icon: 'SparklesIcon', color: 'text-purple-600' },
    { id: 'cardiology', label: 'Cardiología', icon: 'HeartIcon', color: 'text-red-500' },
    { id: 'diabetes', label: 'Diabetes', icon: 'BeakerIcon', color: 'text-blue-600' },
    { id: 'pregnancy', label: 'Embarazo y Maternidad', icon: 'UserIcon', color: 'text-pink-600' },
    { id: 'pediatrics', label: 'Pediatría', icon: 'FaceSmileIcon', color: 'text-green-600' },
    { id: 'dermatology', label: 'Dermatología', icon: 'SunIcon', color: 'text-yellow-600' },
    { id: 'orthopedics', label: 'Traumatología', icon: 'WrenchScrewdriverIcon', color: 'text-gray-600' },
    { id: 'ophthalmology', label: 'Oftalmología', icon: 'EyeIcon', color: 'text-indigo-600' },
    { id: 'dentistry', label: 'Odontología', icon: 'FaceSmileIcon', color: 'text-teal-600' },
    { id: 'geriatrics', label: 'Geriatría', icon: 'UserGroupIcon', color: 'text-amber-600' }
  ];

  const handleInterestToggle = (interestId) => {
    setSelectedInterests(prev => {
      if (prev?.includes(interestId)) {
        return prev?.filter(id => id !== interestId);
      } else {
        return [...prev, interestId];
      }
    });
  };

  const handleSave = () => {
    onSave(selectedInterests);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setSelectedInterests(interests?.selected);
    setIsEditing(false);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Intereses de Salud
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Personaliza tu contenido seleccionando tus áreas de interés
          </p>
        </div>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-button hover:bg-primary/90 transition-colors duration-200"
          >
            <Icon name="PencilIcon" size={16} className="mr-2" />
            Editar
          </button>
        )}
      </div>
      {/* Current Interests Summary */}
      {!isEditing && (
        <div className="mb-6">
          <p className="text-sm text-muted-foreground mb-3">
            Intereses seleccionados ({selectedInterests?.length}):
          </p>
          <div className="flex flex-wrap gap-2">
            {selectedInterests?.map(interestId => {
              const interest = availableInterests?.find(i => i?.id === interestId);
              return interest ? (
                <span
                  key={interestId}
                  className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                >
                  <Icon name={interest?.icon} size={14} className={`mr-1 ${interest?.color}`} />
                  {interest?.label}
                </span>
              ) : null;
            })}
          </div>
          {selectedInterests?.length === 0 && (
            <p className="text-muted-foreground text-sm italic">
              No has seleccionado ningún interés aún
            </p>
          )}
        </div>
      )}
      {/* Interest Selection Grid */}
      {isEditing && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
            {availableInterests?.map(interest => (
              <button
                key={interest?.id}
                onClick={() => handleInterestToggle(interest?.id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 text-left ${
                  selectedInterests?.includes(interest?.id)
                    ? 'border-primary bg-primary/5 shadow-sm'
                    : 'border-border hover:border-primary/50 hover:bg-muted/50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon 
                    name={interest?.icon} 
                    size={20} 
                    className={interest?.color}
                  />
                  <span className="font-medium text-foreground text-sm">
                    {interest?.label}
                  </span>
                  {selectedInterests?.includes(interest?.id) && (
                    <Icon 
                      name="CheckCircleIcon" 
                      size={16} 
                      className="text-primary ml-auto"
                    />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Selection Counter */}
          <div className="bg-muted rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Intereses seleccionados:
              </span>
              <span className="text-sm font-medium text-foreground">
                {selectedInterests?.length} de {availableInterests?.length}
              </span>
            </div>
            <div className="w-full bg-border rounded-full h-2 mt-2">
              <div 
                className="bg-primary h-2 rounded-full transition-all duration-300"
                style={{ 
                  width: `${(selectedInterests?.length / availableInterests?.length) * 100}%` 
                }}
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
            <button
              onClick={handleSave}
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-6 py-2 bg-primary text-primary-foreground rounded-button hover:bg-primary/90 transition-colors duration-200"
            >
              <Icon name="CheckIcon" size={16} className="mr-2" />
              Guardar Intereses
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-6 py-2 bg-secondary text-secondary-foreground rounded-button hover:bg-secondary/90 transition-colors duration-200"
            >
              <Icon name="XMarkIcon" size={16} className="mr-2" />
              Cancelar
            </button>
          </div>
        </>
      )}
    </div>
  );
};

HealthInterestsSection.propTypes = {
  interests: PropTypes?.shape({
    selected: PropTypes?.arrayOf(PropTypes?.string)?.isRequired
  })?.isRequired,
  onSave: PropTypes?.func?.isRequired
};

export default HealthInterestsSection;