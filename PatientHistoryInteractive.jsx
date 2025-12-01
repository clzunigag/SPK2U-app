'use client';

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useRouter } from 'next/navigation';
import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import PatientCard from './PatientCard';
import PatientDetailsPanel from './PatientDetailsPanel';
import SearchFilters from './SearchFilters';
import Icon from '@/components/ui/AppIcon';

const PatientHistoryInteractive = ({ initialPatients }) => {
  const router = useRouter();
  const [patients, setPatients] = useState(initialPatients);
  const [filteredPatients, setFilteredPatients] = useState(initialPatients);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isDetailsPanelOpen, setIsDetailsPanelOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [patientsPerPage] = useState(12);

  // Filter and search state
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    status: 'all',
    gender: 'all',
    ageRange: 'all',
    condition: 'all'
  });
  const [sortConfig, setSortConfig] = useState({
    field: 'lastConsultation',
    order: 'desc'
  });

  // Apply filters and search
  useEffect(() => {
    let filtered = [...patients];

    // Apply search
    if (searchTerm) {
      filtered = filtered?.filter(patient =>
        patient?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        patient?.primaryCondition?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        patient?.healthInterests?.some(interest =>
          interest?.toLowerCase()?.includes(searchTerm?.toLowerCase())
        )
      );
    }

    // Apply filters
    if (activeFilters?.status !== 'all') {
      filtered = filtered?.filter(patient => patient?.status === activeFilters?.status);
    }

    if (activeFilters?.gender !== 'all') {
      filtered = filtered?.filter(patient => patient?.gender === activeFilters?.gender);
    }

    if (activeFilters?.ageRange !== 'all') {
      const [min, max] = activeFilters?.ageRange?.split('-')?.map(age => 
        age?.includes('+') ? 100 : parseInt(age)
      );
      filtered = filtered?.filter(patient => {
        if (activeFilters?.ageRange === '60+') {
          return patient?.age >= 60;
        }
        return patient?.age >= min && patient?.age <= max;
      });
    }

    if (activeFilters?.condition !== 'all') {
      filtered = filtered?.filter(patient => 
        patient?.primaryCondition === activeFilters?.condition
      );
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aValue = a?.[sortConfig?.field];
      let bValue = b?.[sortConfig?.field];

      if (sortConfig?.field === 'lastConsultation') {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (sortConfig?.field === 'name') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (sortConfig?.order === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredPatients(filtered);
    setCurrentPage(1);
  }, [patients, searchTerm, activeFilters, sortConfig]);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilter = (filters) => {
    setActiveFilters(filters);
  };

  const handleSort = (field, order) => {
    setSortConfig({ field, order });
  };

  const handleViewDetails = (patientId) => {
    const patient = patients?.find(p => p?.id === patientId);
    setSelectedPatient(patient);
    setIsDetailsPanelOpen(true);
  };

  const handleStartChat = (patientId) => {
    router?.push(`/professional-chat-interface?patientId=${patientId}`);
  };

  const handleCloseDetails = () => {
    setIsDetailsPanelOpen(false);
    setSelectedPatient(null);
  };

  const handleExportData = () => {
    const dataStr = JSON.stringify(filteredPatients, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `patient_history_${new Date()?.toISOString()?.split('T')?.[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement?.setAttribute('href', dataUri);
    linkElement?.setAttribute('download', exportFileDefaultName);
    linkElement?.click();
  };

  // Pagination
  const indexOfLastPatient = currentPage * patientsPerPage;
  const indexOfFirstPatient = indexOfLastPatient - patientsPerPage;
  const currentPatients = filteredPatients?.slice(indexOfFirstPatient, indexOfLastPatient);
  const totalPages = Math.ceil(filteredPatients?.length / patientsPerPage);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  return (
    <div className="min-h-screen bg-background">
      <Header 
        userRole="professional" 
        isAuthenticated={true} 
        userName="Dr. María González"
        notificationCount={3}
      />
      <div className="flex">
        <Sidebar
          userRole="professional"
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
          notificationCount={3}
        />
        
        <main className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-heading font-bold text-foreground">
                  Historial de Pacientes
                </h1>
                <p className="text-muted-foreground">
                  Gestiona y revisa el historial médico de tus pacientes
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleExportData}
                  className="flex items-center space-x-2 px-4 py-2 border border-border text-foreground rounded-button text-sm font-medium hover:bg-muted transition-colors duration-200"
                >
                  <Icon name="ArrowDownTrayIcon" size={16} />
                  <span>Exportar</span>
                </button>
                <div className="text-sm text-muted-foreground">
                  {filteredPatients?.length} pacientes encontrados
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className={`${isDetailsPanelOpen ? 'xl:col-span-2' : 'xl:col-span-3'}`}>
                <SearchFilters
                  onSearch={handleSearch}
                  onFilter={handleFilter}
                  onSort={handleSort}
                />

                {/* Patient Grid */}
                {currentPatients?.length > 0 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                      {currentPatients?.map((patient) => (
                        <PatientCard
                          key={patient?.id}
                          patient={patient}
                          onViewDetails={handleViewDetails}
                          onStartChat={handleStartChat}
                        />
                      ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                      <div className="flex items-center justify-center space-x-2">
                        <button
                          onClick={() => paginate(currentPage - 1)}
                          disabled={currentPage === 1}
                          className="flex items-center space-x-1 px-3 py-2 border border-border rounded-button text-sm font-medium text-foreground hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                        >
                          <Icon name="ChevronLeftIcon" size={16} />
                          <span>Anterior</span>
                        </button>
                        
                        {[...Array(totalPages)]?.map((_, index) => (
                          <button
                            key={index + 1}
                            onClick={() => paginate(index + 1)}
                            className={`px-3 py-2 rounded-button text-sm font-medium transition-colors duration-200 ${
                              currentPage === index + 1
                                ? 'bg-primary text-primary-foreground'
                                : 'border border-border text-foreground hover:bg-muted'
                            }`}
                          >
                            {index + 1}
                          </button>
                        ))}
                        
                        <button
                          onClick={() => paginate(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className="flex items-center space-x-1 px-3 py-2 border border-border rounded-button text-sm font-medium text-foreground hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                        >
                          <span>Siguiente</span>
                          <Icon name="ChevronRightIcon" size={16} />
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="text-center py-12">
                    <Icon name="UserGroupIcon" size={48} className="mx-auto text-muted-foreground mb-4" />
                    <h3 className="text-lg font-heading font-medium text-foreground mb-2">
                      No se encontraron pacientes
                    </h3>
                    <p className="text-muted-foreground">
                      Intenta ajustar los filtros de búsqueda
                    </p>
                  </div>
                )}
              </div>

              {/* Details Panel */}
              {isDetailsPanelOpen && (
                <div className="xl:col-span-1">
                  <PatientDetailsPanel
                    patient={selectedPatient}
                    onClose={handleCloseDetails}
                  />
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

PatientHistoryInteractive.propTypes = {
  initialPatients: PropTypes?.arrayOf(PropTypes?.shape({
    id: PropTypes?.string?.isRequired,
    name: PropTypes?.string?.isRequired,
    age: PropTypes?.number?.isRequired,
    gender: PropTypes?.string?.isRequired,
    avatar: PropTypes?.string?.isRequired,
    avatarAlt: PropTypes?.string?.isRequired,
    status: PropTypes?.oneOf(['active', 'inactive', 'pending'])?.isRequired,
    lastConsultation: PropTypes?.string?.isRequired,
    totalConsultations: PropTypes?.number?.isRequired,
    primaryCondition: PropTypes?.string?.isRequired,
    healthInterests: PropTypes?.arrayOf(PropTypes?.string)?.isRequired,
    email: PropTypes?.string?.isRequired,
    phone: PropTypes?.string?.isRequired,
    registrationDate: PropTypes?.string?.isRequired,
    consultationHistory: PropTypes?.arrayOf(PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      topic: PropTypes?.string?.isRequired,
      date: PropTypes?.string?.isRequired,
      summary: PropTypes?.string?.isRequired,
      professional: PropTypes?.string?.isRequired,
      duration: PropTypes?.number?.isRequired
    }))?.isRequired,
    professionalNotes: PropTypes?.arrayOf(PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      professional: PropTypes?.string?.isRequired,
      date: PropTypes?.string?.isRequired,
      content: PropTypes?.string?.isRequired,
      recommendations: PropTypes?.string
    }))?.isRequired
  }))?.isRequired
};

export default PatientHistoryInteractive;