'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import RegistrationHeader from './RegistrationHeader';
import RegistrationForm from './RegistrationForm';
import TrustSignals from './TrustSignals';
import PropTypes from 'prop-types';

const UserRegistrationInteractive = ({ healthInterests, certifications }) => {
  const router = useRouter();

  const handleRegistrationSubmit = async (formData) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock successful registration
    console.log('Registration data:', formData);
    
    // Redirect to main dashboard
    router?.push('/user-main-dashboard');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <RegistrationHeader />
          
          <div className="bg-card border border-border rounded-card shadow-card p-8">
            <RegistrationForm 
              healthInterests={healthInterests}
              onSubmit={handleRegistrationSubmit}
            />
          </div>

          <TrustSignals certifications={certifications} />
        </div>
      </div>
    </div>
  );
};

UserRegistrationInteractive.propTypes = {
  healthInterests: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      name: PropTypes?.string?.isRequired
    })
  )?.isRequired,
  certifications: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      name: PropTypes?.string?.isRequired,
      icon: PropTypes?.string?.isRequired
    })
  )?.isRequired
};

export default UserRegistrationInteractive;