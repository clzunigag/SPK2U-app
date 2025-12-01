'use client';

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Header from '@/components/common/Header';
import ProfileHeader from './ProfileHeader';
import BasicInfoForm from './BasicInfoForm';
import HealthInterestsSection from './HealthInterestsSection';
import SecuritySection from './SecuritySection';
import ActivitySummary from './ActivitySummary';
import Icon from '@/components/ui/AppIcon';

const ProfileManagementInteractive = ({ initialData }) => {
  const [userData, setUserData] = useState(initialData?.user);
  const [activeTab, setActiveTab] = useState('basic');
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const tabs = [
    { id: 'basic', label: 'Información Personal', icon: 'UserIcon' },
    { id: 'interests', label: 'Intereses de Salud', icon: 'HeartIcon' },
    { id: 'security', label: 'Seguridad', icon: 'LockClosedIcon' },
    { id: 'activity', label: 'Actividad', icon: 'ClockIcon' }
  ];

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 3000);
  };

  const handleBasicInfoSave = (formData) => {
    setUserData(prev => ({
      ...prev,
      ...formData,
      lastUpdated: new Date()?.toLocaleDateString('es-ES')
    }));
    showSuccess('Información personal actualizada correctamente');
  };

  const handleInterestsSave = (selectedInterests) => {
    setUserData(prev => ({
      ...prev,
      interests: {
        ...prev?.interests,
        selected: selectedInterests
      }
    }));
    showSuccess('Intereses de salud actualizados correctamente');
  };

  const handlePasswordChange = (passwordData) => {
    // Mock password change - in real app would call API
    console.log('Password change requested:', passwordData);
    showSuccess('Contraseña cambiada correctamente');
  };

  const handleImageUpload = () => {
    // Mock image upload - in real app would handle file upload
    showSuccess('Funcionalidad de carga de imagen próximamente');
  };

  useEffect(() => {
    // Save to localStorage for persistence
    try {
      localStorage.setItem('userProfile', JSON.stringify(userData));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [userData]);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        userRole="patient" 
        isAuthenticated={true} 
        userName={userData?.name}
        notificationCount={2}
      />
      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed top-20 right-4 z-1100 bg-success text-success-foreground px-4 py-3 rounded-lg shadow-lg flex items-center space-x-2 animate-in slide-in-from-right">
          <Icon name="CheckCircleIcon" size={20} />
          <span className="text-sm font-medium">{successMessage}</span>
        </div>
      )}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
            Gestión de Perfil
          </h1>
          <p className="text-muted-foreground">
            Administra tu información personal, intereses de salud y configuración de seguridad
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-lg border border-border p-4 sticky top-24">
              <nav className="space-y-2">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`w-full flex items-center space-x-3 px-3 py-2 rounded-button text-sm font-medium transition-colors duration-200 ${
                      activeTab === tab?.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-foreground hover:text-primary hover:bg-muted'
                    }`}
                  >
                    <Icon name={tab?.icon} size={18} />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="space-y-6">
              {/* Profile Header - Always Visible */}
              <ProfileHeader 
                user={userData} 
                onImageUpload={handleImageUpload}
              />

              {/* Tab Content */}
              {activeTab === 'basic' && (
                <BasicInfoForm 
                  user={userData} 
                  onSave={handleBasicInfoSave}
                />
              )}

              {activeTab === 'interests' && (
                <HealthInterestsSection 
                  interests={userData?.interests} 
                  onSave={handleInterestsSave}
                />
              )}

              {activeTab === 'security' && (
                <SecuritySection 
                  onPasswordChange={handlePasswordChange}
                />
              )}

              {activeTab === 'activity' && (
                <ActivitySummary 
                  activities={initialData?.activities}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

ProfileManagementInteractive.propTypes = {
  initialData: PropTypes?.shape({
    user: PropTypes?.shape({
      name: PropTypes?.string?.isRequired,
      email: PropTypes?.string?.isRequired,
      phone: PropTypes?.string?.isRequired,
      birthDate: PropTypes?.string?.isRequired,
      gender: PropTypes?.string?.isRequired,
      address: PropTypes?.string?.isRequired,
      emergencyContact: PropTypes?.string?.isRequired,
      profileImage: PropTypes?.string?.isRequired,
      profileImageAlt: PropTypes?.string?.isRequired,
      age: PropTypes?.number?.isRequired,
      lastUpdated: PropTypes?.string?.isRequired,
      interests: PropTypes?.shape({
        selected: PropTypes?.arrayOf(PropTypes?.string)?.isRequired
      })?.isRequired
    })?.isRequired,
    activities: PropTypes?.arrayOf(
      PropTypes?.shape({
        id: PropTypes?.string?.isRequired,
        type: PropTypes?.string?.isRequired,
        title: PropTypes?.string?.isRequired,
        description: PropTypes?.string?.isRequired,
        timestamp: PropTypes?.string?.isRequired
      })
    )?.isRequired
  })?.isRequired
};

export default ProfileManagementInteractive;