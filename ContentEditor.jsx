'use client';

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const ContentEditor = ({ onSave, editingContent = null, categories = [] }) => {
  const [content, setContent] = useState({
    title: editingContent?.title || '',
    category: editingContent?.category || '',
    content: editingContent?.content || '',
    status: editingContent?.status || 'draft',
    scheduledDate: editingContent?.scheduledDate || '',
    tags: editingContent?.tags || [],
    featuredImage: editingContent?.featuredImage || ''
  });

  const [newTag, setNewTag] = useState('');
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const handleInputChange = (field, value) => {
    setContent(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addTag = () => {
    if (newTag?.trim() && !content?.tags?.includes(newTag?.trim())) {
      setContent(prev => ({
        ...prev,
        tags: [...prev?.tags, newTag?.trim()]
      }));
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove) => {
    setContent(prev => ({
      ...prev,
      tags: prev?.tags?.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSave = () => {
    if (content?.title?.trim() && content?.content?.trim()) {
      onSave({
        ...content,
        id: editingContent?.id || Date.now(),
        lastModified: new Date()?.toISOString(),
        author: 'Dr. María González'
      });
      
      // Reset form if creating new content
      if (!editingContent) {
        setContent({
          title: '',
          category: '',
          content: '',
          status: 'draft',
          scheduledDate: '',
          tags: [],
          featuredImage: ''
        });
      }
    }
  };

  const formatText = (format) => {
    const textarea = document.getElementById('content-textarea');
    const start = textarea?.selectionStart;
    const end = textarea?.selectionEnd;
    const selectedText = content?.content?.substring(start, end);
    
    let formattedText = '';
    switch (format) {
      case 'bold':
        formattedText = `**${selectedText}**`;
        break;
      case 'italic':
        formattedText = `*${selectedText}*`;
        break;
      case 'header':
        formattedText = `## ${selectedText}`;
        break;
      case 'bullet':
        formattedText = `• ${selectedText}`;
        break;
      default:
        formattedText = selectedText;
    }
    
    const newContent = content?.content?.substring(0, start) + formattedText + content?.content?.substring(end);
    handleInputChange('content', newContent);
  };

  return (
    <div className="bg-card border border-border rounded-card shadow-card">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-heading font-semibold text-foreground">
            {editingContent ? 'Editar Contenido' : 'Crear Nuevo Contenido'}
          </h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsPreviewMode(!isPreviewMode)}
              className="px-3 py-2 text-sm font-medium text-foreground bg-muted hover:bg-muted/80 rounded-button transition-colors duration-200"
            >
              <Icon name={isPreviewMode ? "PencilIcon" : "EyeIcon"} size={16} className="mr-2" />
              {isPreviewMode ? 'Editar' : 'Vista Previa'}
            </button>
            <button
              onClick={handleSave}
              disabled={!content?.title?.trim() || !content?.content?.trim()}
              className="px-4 py-2 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 disabled:bg-muted disabled:text-muted-foreground rounded-button transition-colors duration-200"
            >
              <Icon name="CheckIcon" size={16} className="mr-2" />
              Guardar
            </button>
          </div>
        </div>

        {!isPreviewMode ? (
          <div className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Título del Artículo
              </label>
              <input
                type="text"
                value={content?.title}
                onChange={(e) => handleInputChange('title', e?.target?.value)}
                placeholder="Ingrese el título del artículo..."
                className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Category and Status */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Categoría
                </label>
                <select
                  value={content?.category}
                  onChange={(e) => handleInputChange('category', e?.target?.value)}
                  className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Seleccionar categoría</option>
                  {categories?.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Estado
                </label>
                <select
                  value={content?.status}
                  onChange={(e) => handleInputChange('status', e?.target?.value)}
                  className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="draft">Borrador</option>
                  <option value="published">Publicado</option>
                  <option value="scheduled">Programado</option>
                </select>
              </div>
            </div>

            {/* Scheduled Date */}
            {content?.status === 'scheduled' && (
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Fecha de Publicación
                </label>
                <input
                  type="datetime-local"
                  value={content?.scheduledDate}
                  onChange={(e) => handleInputChange('scheduledDate', e?.target?.value)}
                  className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            )}

            {/* Featured Image */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Imagen Destacada (URL)
              </label>
              <input
                type="url"
                value={content?.featuredImage}
                onChange={(e) => handleInputChange('featuredImage', e?.target?.value)}
                placeholder="https://ejemplo.com/imagen.jpg"
                className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            {/* Formatting Toolbar */}
            <div className="border border-border rounded-button p-3 bg-muted">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <button
                  onClick={() => formatText('bold')}
                  className="p-2 text-foreground hover:bg-background rounded-button transition-colors duration-200"
                  title="Negrita"
                >
                  <Icon name="BoldIcon" size={16} />
                </button>
                <button
                  onClick={() => formatText('italic')}
                  className="p-2 text-foreground hover:bg-background rounded-button transition-colors duration-200"
                  title="Cursiva"
                >
                  <Icon name="ItalicIcon" size={16} />
                </button>
                <button
                  onClick={() => formatText('header')}
                  className="p-2 text-foreground hover:bg-background rounded-button transition-colors duration-200"
                  title="Encabezado"
                >
                  <Icon name="HashtagIcon" size={16} />
                </button>
                <button
                  onClick={() => formatText('bullet')}
                  className="p-2 text-foreground hover:bg-background rounded-button transition-colors duration-200"
                  title="Lista"
                >
                  <Icon name="ListBulletIcon" size={16} />
                </button>
              </div>
              
              <textarea
                id="content-textarea"
                value={content?.content}
                onChange={(e) => handleInputChange('content', e?.target?.value)}
                placeholder="Escriba el contenido del artículo aquí..."
                rows={12}
                className="w-full px-3 py-2 border border-border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Etiquetas
              </label>
              <div className="flex flex-wrap gap-2 mb-2">
                {content?.tags?.map(tag => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 bg-accent text-accent-foreground text-sm rounded-full"
                  >
                    {tag}
                    <button
                      onClick={() => removeTag(tag)}
                      className="ml-2 text-accent-foreground hover:text-accent-foreground/80"
                    >
                      <Icon name="XMarkIcon" size={14} />
                    </button>
                  </span>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e?.target?.value)}
                  onKeyPress={(e) => e?.key === 'Enter' && addTag()}
                  placeholder="Agregar etiqueta..."
                  className="flex-1 px-3 py-2 border border-border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <button
                  onClick={addTag}
                  className="px-3 py-2 bg-secondary text-secondary-foreground hover:bg-secondary/90 rounded-button transition-colors duration-200"
                >
                  <Icon name="PlusIcon" size={16} />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Preview Mode */
          (<div className="prose max-w-none">
            <div className="mb-6">
              {content?.featuredImage && (
                <div className="mb-4 rounded-card overflow-hidden">
                  <AppImage
                    src={content?.featuredImage}
                    alt={`Imagen destacada para el artículo: ${content?.title}`}
                    className="w-full h-64 object-cover"
                  />
                </div>
              )}
              <h1 className="text-2xl font-heading font-bold text-foreground mb-2">
                {content?.title || 'Título del Artículo'}
              </h1>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-4">
                <span>Categoría: {content?.category || 'Sin categoría'}</span>
                <span>Estado: {content?.status === 'draft' ? 'Borrador' : content?.status === 'published' ? 'Publicado' : 'Programado'}</span>
              </div>
              {content?.tags?.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {content?.tags?.map(tag => (
                    <span
                      key={tag}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            <div className="text-foreground whitespace-pre-wrap">
              {content?.content || 'El contenido aparecerá aquí...'}
            </div>
          </div>)
        )}
      </div>
    </div>
  );
};

ContentEditor.propTypes = {
  onSave: PropTypes?.func?.isRequired,
  editingContent: PropTypes?.shape({
    id: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number]),
    title: PropTypes?.string,
    category: PropTypes?.string,
    content: PropTypes?.string,
    status: PropTypes?.string,
    scheduledDate: PropTypes?.string,
    tags: PropTypes?.arrayOf(PropTypes?.string),
    featuredImage: PropTypes?.string
  }),
  categories: PropTypes?.arrayOf(PropTypes?.string)?.isRequired
};

export default ContentEditor;