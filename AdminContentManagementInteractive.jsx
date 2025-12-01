'use client';

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Header from '@/components/common/Header';
import Sidebar from '@/components/common/Sidebar';
import ContentEditor from './ContentEditor';
import ContentLibrary from './ContentLibrary';
import ContentMetrics from './ContentMetrics';
import Icon from '@/components/ui/AppIcon';

const AdminContentManagementInteractive = ({ initialData }) => {
  const [activeTab, setActiveTab] = useState('editor');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [contents, setContents] = useState(initialData?.contents);
  const [editingContent, setEditingContent] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);

  const categories = initialData?.categories;
  const metrics = initialData?.metrics;

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setContents(prevContents => 
        prevContents?.map(content => ({
          ...content,
          views: content?.views + Math.floor(Math.random() * 3)
        }))
      );
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleSaveContent = (contentData) => {
    if (editingContent) {
      // Update existing content
      setContents(prevContents =>
        prevContents?.map(content =>
          content?.id === editingContent?.id ? contentData : content
        )
      );
      setEditingContent(null);
    } else {
      // Add new content
      setContents(prevContents => [contentData, ...prevContents]);
    }
    
    // Switch to library tab to see the result
    setActiveTab('library');
  };

  const handleEditContent = (content) => {
    setEditingContent(content);
    setActiveTab('editor');
  };

  const handleDeleteContent = (contentId) => {
    setShowDeleteConfirm(contentId);
  };

  const confirmDelete = () => {
    if (showDeleteConfirm) {
      setContents(prevContents =>
        prevContents?.filter(content => content?.id !== showDeleteConfirm)
      );
      setShowDeleteConfirm(null);
    }
  };

  const tabs = [
    { id: 'editor', label: 'Editor', icon: 'PencilIcon' },
    { id: 'library', label: 'Biblioteca', icon: 'DocumentDuplicateIcon' },
    { id: 'metrics', label: 'Métricas', icon: 'ChartBarIcon' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header 
        userRole="admin" 
        isAuthenticated={true} 
        userName="Dr. María González"
      />
      <div className="flex">
        <Sidebar 
          userRole="admin"
          isCollapsed={isSidebarCollapsed}
          onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />
        
        <main className={`flex-1 transition-all duration-300 ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-64'}`}>
          <div className="p-6">
            {/* Page Header */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-heading font-bold text-foreground">
                    Gestión de Contenido
                  </h1>
                  <p className="text-muted-foreground">
                    Crea, edita y administra el contenido de salud para los pacientes
                  </p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => {
                      setEditingContent(null);
                      setActiveTab('editor');
                    }}
                    className="px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-button transition-colors duration-200 flex items-center"
                  >
                    <Icon name="PlusIcon" size={16} className="mr-2" />
                    Nuevo Artículo
                  </button>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="border-b border-border">
                <nav className="flex space-x-8">
                  {tabs?.map((tab) => (
                    <button
                      key={tab?.id}
                      onClick={() => setActiveTab(tab?.id)}
                      className={`
                        flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200
                        ${activeTab === tab?.id
                          ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                        }
                      `}
                    >
                      <Icon name={tab?.icon} size={16} />
                      <span>{tab?.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {activeTab === 'editor' && (
                <ContentEditor
                  onSave={handleSaveContent}
                  editingContent={editingContent}
                  categories={categories}
                />
              )}

              {activeTab === 'library' && (
                <ContentLibrary
                  contents={contents}
                  onEdit={handleEditContent}
                  onDelete={handleDeleteContent}
                  categories={categories}
                />
              )}

              {activeTab === 'metrics' && (
                <ContentMetrics metrics={metrics} />
              )}
            </div>
          </div>
        </main>
      </div>
      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-1200">
          <div className="bg-card border border-border rounded-card p-6 max-w-md w-full mx-4 shadow-modal">
            <div className="flex items-center mb-4">
              <div className="p-3 bg-error/10 rounded-full mr-4">
                <Icon name="ExclamationTriangleIcon" size={24} className="text-error" />
              </div>
              <div>
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  Confirmar Eliminación
                </h3>
                <p className="text-sm text-muted-foreground">
                  Esta acción no se puede deshacer.
                </p>
              </div>
            </div>
            
            <p className="text-foreground mb-6">
              ¿Está seguro de que desea eliminar este artículo? Se perderá todo el contenido y las estadísticas asociadas.
            </p>
            
            <div className="flex justify-end space-x-3">
              <button
                onClick={() => setShowDeleteConfirm(null)}
                className="px-4 py-2 text-foreground bg-muted hover:bg-muted/80 rounded-button transition-colors duration-200"
              >
                Cancelar
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 bg-error text-error-foreground hover:bg-error/90 rounded-button transition-colors duration-200"
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

AdminContentManagementInteractive.propTypes = {
  initialData: PropTypes?.shape({
    contents: PropTypes?.array?.isRequired,
    categories: PropTypes?.array?.isRequired,
    metrics: PropTypes?.object?.isRequired
  })?.isRequired
};

export default AdminContentManagementInteractive;