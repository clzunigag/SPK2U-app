'use client';

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const SearchFilters = ({ onSearch, onFilter, onSort }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState({
    status: 'all',
    gender: 'all',
    ageRange: 'all',
    condition: 'all'
  });
  const [sortBy, setSortBy] = useState('lastConsultation');
  const [sortOrder, setSortOrder] = useState('desc');

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleFilterChange = (filterType, value) => {
    const newFilters = {
      ...selectedFilters,
      [filterType]: value
    };
    setSelectedFilters(newFilters);
    onFilter(newFilters);
  };

  const handleSortChange = (field) => {
    const newOrder = sortBy === field && sortOrder === 'desc' ? 'asc' : 'desc';
    setSortBy(field);
    setSortOrder(newOrder);
    onSort(field, newOrder);
  };

  const clearFilters = () => {
    const defaultFilters = {
      status: 'all',
      gender: 'all',
      ageRange: 'all',
      condition: 'all'
    };
    setSelectedFilters(defaultFilters);
    setSearchTerm('');
    onFilter(defaultFilters);
    onSearch('');
  };

  return (
    <div className="bg-card border border-border rounded-card p-6 mb-6">
      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative">
          <Icon
            name="MagnifyingGlassIcon"
            size={20}
            className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Buscar pacientes por nombre, condición o tema de consulta..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-4 py-3 border border-border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          />
        </div>
      </div>
      {/* Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Estado
          </label>
          <select
            value={selectedFilters?.status}
            onChange={(e) => handleFilterChange('status', e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          >
            <option value="all">Todos los estados</option>
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
            <option value="pending">Pendiente</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Género
          </label>
          <select
            value={selectedFilters?.gender}
            onChange={(e) => handleFilterChange('gender', e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          >
            <option value="all">Todos los géneros</option>
            <option value="Masculino">Masculino</option>
            <option value="Femenino">Femenino</option>
            <option value="Otro">Otro</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Rango de Edad
          </label>
          <select
            value={selectedFilters?.ageRange}
            onChange={(e) => handleFilterChange('ageRange', e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          >
            <option value="all">Todas las edades</option>
            <option value="18-30">18-30 años</option>
            <option value="31-45">31-45 años</option>
            <option value="46-60">46-60 años</option>
            <option value="60+">60+ años</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Condición
          </label>
          <select
            value={selectedFilters?.condition}
            onChange={(e) => handleFilterChange('condition', e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          >
            <option value="all">Todas las condiciones</option>
            <option value="Diabetes">Diabetes</option>
            <option value="Hipertensión">Hipertensión</option>
            <option value="Ansiedad">Ansiedad</option>
            <option value="Depresión">Depresión</option>
            <option value="Dolor Crónico">Dolor Crónico</option>
          </select>
        </div>
      </div>
      {/* Sort Options */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-foreground">Ordenar por:</span>
          <div className="flex space-x-2">
            <button
              onClick={() => handleSortChange('lastConsultation')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-button text-sm font-medium transition-colors duration-200 ${
                sortBy === 'lastConsultation' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <span>Última Consulta</span>
              {sortBy === 'lastConsultation' && (
                <Icon
                  name={sortOrder === 'desc' ? 'ChevronDownIcon' : 'ChevronUpIcon'}
                  size={16}
                />
              )}
            </button>
            <button
              onClick={() => handleSortChange('name')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-button text-sm font-medium transition-colors duration-200 ${
                sortBy === 'name' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <span>Nombre</span>
              {sortBy === 'name' && (
                <Icon
                  name={sortOrder === 'desc' ? 'ChevronDownIcon' : 'ChevronUpIcon'}
                  size={16}
                />
              )}
            </button>
            <button
              onClick={() => handleSortChange('totalConsultations')}
              className={`flex items-center space-x-1 px-3 py-2 rounded-button text-sm font-medium transition-colors duration-200 ${
                sortBy === 'totalConsultations' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              <span>Consultas</span>
              {sortBy === 'totalConsultations' && (
                <Icon
                  name={sortOrder === 'desc' ? 'ChevronDownIcon' : 'ChevronUpIcon'}
                  size={16}
                />
              )}
            </button>
          </div>
        </div>

        <button
          onClick={clearFilters}
          className="flex items-center space-x-2 px-4 py-2 border border-border text-foreground rounded-button text-sm font-medium hover:bg-muted transition-colors duration-200"
        >
          <Icon name="XMarkIcon" size={16} />
          <span>Limpiar Filtros</span>
        </button>
      </div>
    </div>
  );
};

SearchFilters.propTypes = {
  onSearch: PropTypes?.func?.isRequired,
  onFilter: PropTypes?.func?.isRequired,
  onSort: PropTypes?.func?.isRequired
};

export default SearchFilters;