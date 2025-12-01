'use client';

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const ContentLibrary = ({ contents = [], onEdit, onDelete, categories = [] }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  const getStatusColor = (status) => {
    switch (status) {
      case 'published':
        return 'bg-success text-success-foreground';
      case 'draft':
        return 'bg-warning text-warning-foreground';
      case 'scheduled':
        return 'bg-accent text-accent-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'published':
        return 'Publicado';
      case 'draft':
        return 'Borrador';
      case 'scheduled':
        return 'Programado';
      default:
        return 'Desconocido';
    }
  };

  const filteredContents = contents?.filter(content => {
      const matchesSearch = content?.title?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                          content?.content?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesCategory = !selectedCategory || content?.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })?.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'title':
          aValue = a?.title?.toLowerCase();
          bValue = b?.title?.toLowerCase();
          break;
        case 'category':
          aValue = a?.category?.toLowerCase();
          bValue = b?.category?.toLowerCase();
          break;
        case 'views':
          aValue = a?.views || 0;
          bValue = b?.views || 0;
          break;
        case 'date':
        default:
          aValue = new Date(a.lastModified || a.publishedDate);
          bValue = new Date(b.lastModified || b.publishedDate);
          break;
      }
      
      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

  const formatDate = (dateString) => {
    if (!dateString) return 'Sin fecha';
    return new Date(dateString)?.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-card shadow-card">
      <div className="p-6 border-b border-border">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
          Biblioteca de Contenido
        </h2>
        
        {/* Filters and Search */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div>
            <input
              type="text"
              placeholder="Buscar contenido..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          
          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e?.target?.value)}
              className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="">Todas las categorías</option>
              {categories?.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
          
          <div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e?.target?.value)}
              className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            >
              <option value="date">Fecha</option>
              <option value="title">Título</option>
              <option value="category">Categoría</option>
              <option value="views">Visualizaciones</option>
            </select>
          </div>
          
          <div>
            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="w-full px-3 py-2 border border-border rounded-button bg-muted text-foreground hover:bg-muted/80 transition-colors duration-200 flex items-center justify-center"
            >
              <Icon 
                name={sortOrder === 'asc' ? "ArrowUpIcon" : "ArrowDownIcon"} 
                size={16} 
                className="mr-2" 
              />
              {sortOrder === 'asc' ? 'Ascendente' : 'Descendente'}
            </button>
          </div>
        </div>
      </div>
      {/* Content Table - Desktop */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Contenido
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Categoría
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Fecha
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Vistas
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredContents?.map((content) => (
              <tr key={content?.id} className="hover:bg-muted/50 transition-colors duration-200">
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    {content?.featuredImage && (
                      <div className="w-12 h-12 rounded-card overflow-hidden mr-3 flex-shrink-0">
                        <AppImage
                          src={content?.featuredImage}
                          alt={`Miniatura del artículo: ${content?.title}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-medium text-foreground">
                        {content?.title}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Por {content?.author}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  {content?.category}
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(content?.status)}`}>
                    {getStatusText(content?.status)}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {formatDate(content?.lastModified || content?.publishedDate)}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  <div className="flex items-center">
                    <Icon name="EyeIcon" size={16} className="mr-1 text-muted-foreground" />
                    {content?.views || 0}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onEdit(content)}
                      className="p-2 text-foreground hover:text-primary hover:bg-muted rounded-button transition-colors duration-200"
                      title="Editar"
                    >
                      <Icon name="PencilIcon" size={16} />
                    </button>
                    <button
                      onClick={() => onDelete(content?.id)}
                      className="p-2 text-foreground hover:text-error hover:bg-muted rounded-button transition-colors duration-200"
                      title="Eliminar"
                    >
                      <Icon name="TrashIcon" size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Content Cards - Mobile */}
      <div className="md:hidden p-4 space-y-4">
        {filteredContents?.map((content) => (
          <div key={content?.id} className="bg-muted rounded-card p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h3 className="text-sm font-medium text-foreground mb-1">
                  {content?.title}
                </h3>
                <p className="text-xs text-muted-foreground mb-2">
                  Por {content?.author}
                </p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>{content?.category}</span>
                  <span>{formatDate(content?.lastModified || content?.publishedDate)}</span>
                  <div className="flex items-center">
                    <Icon name="EyeIcon" size={14} className="mr-1" />
                    {content?.views || 0}
                  </div>
                </div>
              </div>
              <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(content?.status)}`}>
                {getStatusText(content?.status)}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              {content?.featuredImage && (
                <div className="w-16 h-16 rounded-card overflow-hidden">
                  <AppImage
                    src={content?.featuredImage}
                    alt={`Miniatura del artículo: ${content?.title}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex items-center space-x-2 ml-auto">
                <button
                  onClick={() => onEdit(content)}
                  className="p-2 text-foreground hover:text-primary hover:bg-background rounded-button transition-colors duration-200"
                >
                  <Icon name="PencilIcon" size={16} />
                </button>
                <button
                  onClick={() => onDelete(content?.id)}
                  className="p-2 text-foreground hover:text-error hover:bg-background rounded-button transition-colors duration-200"
                >
                  <Icon name="TrashIcon" size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredContents?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="DocumentTextIcon" size={48} className="mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground">
            No se encontró contenido que coincida con los filtros seleccionados.
          </p>
        </div>
      )}
    </div>
  );
};

ContentLibrary.propTypes = {
  contents: PropTypes?.arrayOf(PropTypes?.shape({
    id: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired,
    title: PropTypes?.string?.isRequired,
    category: PropTypes?.string?.isRequired,
    content: PropTypes?.string?.isRequired,
    status: PropTypes?.string?.isRequired,
    author: PropTypes?.string?.isRequired,
    lastModified: PropTypes?.string,
    publishedDate: PropTypes?.string,
    views: PropTypes?.number,
    featuredImage: PropTypes?.string,
    tags: PropTypes?.arrayOf(PropTypes?.string)
  }))?.isRequired,
  onEdit: PropTypes?.func?.isRequired,
  onDelete: PropTypes?.func?.isRequired,
  categories: PropTypes?.arrayOf(PropTypes?.string)?.isRequired
};

export default ContentLibrary;