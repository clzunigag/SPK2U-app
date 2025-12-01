'use client';

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import ConsultationQueue from './ConsultationQueue';
import MetricsWidget from './MetricsWidget';
import UpcomingSchedule from './UpcomingSchedule';
import AvailabilityStatus from './AvailabilityStatus';
import QuickActions from './QuickActions';
import RecentActivity from './RecentActivity';

const ProfessionalDashboardInteractive = ({ initialData }) => {
  const [availabilityStatus, setAvailabilityStatus] = useState(initialData?.availabilityStatus);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      // Update notifications or other real-time data
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = (newStatus) => {
    setAvailabilityStatus(newStatus);
    // Here you would typically send the status update to your backend
    console.log('Status changed to:', newStatus);
  };

  const handleQuickAction = (actionType) => {
    switch (actionType) {
      case 'chat':
        // Handle chat action
        console.log('Opening chat interface');
        break;
      case 'history':
        // Handle history action
        console.log('Opening patient history');
        break;
      case 'schedule':
        // Handle schedule action
        console.log('Opening schedule');
        break;
      case 'resources':
        // Handle resources action
        console.log('Opening resources');
        break;
      default:
        console.log('Unknown action:', actionType);
    }
  };

  return (
    <div className="space-y-8">
      {/* Metrics Overview */}
      <MetricsWidget metrics={initialData?.metrics} />
      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Primary Content */}
        <div className="lg:col-span-2 space-y-8">
          <ConsultationQueue consultations={initialData?.consultations} />
          <UpcomingSchedule appointments={initialData?.appointments} />
        </div>
        
        {/* Right Column - Secondary Content */}
        <div className="space-y-8">
          <AvailabilityStatus 
            initialStatus={availabilityStatus}
            onStatusChange={handleStatusChange}
          />
          <QuickActions 
            actions={initialData?.quickActions}
            onActionClick={handleQuickAction}
          />
          <RecentActivity activities={initialData?.recentActivity} />
        </div>
      </div>
    </div>
  );
};

ProfessionalDashboardInteractive.propTypes = {
  initialData: PropTypes?.shape({
    availabilityStatus: PropTypes?.oneOf(['available', 'busy', 'away', 'offline'])?.isRequired,
    metrics: PropTypes?.array?.isRequired,
    consultations: PropTypes?.array?.isRequired,
    appointments: PropTypes?.array?.isRequired,
    quickActions: PropTypes?.array?.isRequired,
    recentActivity: PropTypes?.array?.isRequired
  })?.isRequired
};

export default ProfessionalDashboardInteractive;