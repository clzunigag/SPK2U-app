'use client';

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const ExportControls = ({ onExport }) => {
  const [selectedFormat, setSelectedFormat] = useState('csv');
  const [selectedDateRange, setSelectedDateRange] = useState('last_30_days');
  const [isExporting, setIsExporting] = useState(false);

  const formatOptions = [
    { value: 'csv', label: 'CSV', icon: 'DocumentTextIcon' },
    { value: 'pdf', label: 'PDF', icon: 'DocumentArrowDownIcon' },
    { value: 'excel', label: 'Excel', icon: 'TableCellsIcon' }
  ];

  const dateRangeOptions = [
    { value: 'last_7_days', label: 'Últimos 7 días' },
    { value: 'last_30_days', label: 'Últimos 30 días' },
    { value: 'last_90_days', label: 'Últimos 90 días' },
    { value: 'custom', label: 'Rango personalizado' }
  ];

  const handleExport = async () => {
    setIsExporting(true);
    try {
      if (onExport) {
        await onExport({
          format: selectedFormat,
          dateRange: selectedDateRange
        });
      }
    } catch (error) {
      console.error('Error exporting data:', error);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="bg-card border border-border rounded-card p-6 shadow-card">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-heading font-semibold text-foreground">
          Exportar Datos
        </h3>
        <Icon name="ArrowDownTrayIcon" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-4">
        {/* Format Selection */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Formato de Exportación
          </label>
          <div className="grid grid-cols-3 gap-2">
            {formatOptions?.map((format) => (
              <button
                key={format?.value}
                onClick={() => setSelectedFormat(format?.value)}
                className={`flex items-center justify-center space-x-2 p-3 rounded-button border transition-all duration-200 ${
                  selectedFormat === format?.value
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border hover:border-primary hover:bg-muted'
                }`}
              >
                <Icon name={format?.icon} size={16} />
                <span className="text-sm font-medium">{format?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Date Range Selection */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Rango de Fechas
          </label>
          <select
            value={selectedDateRange}
            onChange={(e) => setSelectedDateRange(e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent"
          >
            {dateRangeOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>

        {/* Export Button */}
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-primary text-primary-foreground rounded-button hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isExporting ? (
            <>
              <Icon name="ArrowPathIcon" size={16} className="animate-spin" />
              <span>Exportando...</span>
            </>
          ) : (
            <>
              <Icon name="ArrowDownTrayIcon" size={16} />
              <span>Exportar Datos</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};

ExportControls.propTypes = {
  onExport: PropTypes?.func
};

export default ExportControls;