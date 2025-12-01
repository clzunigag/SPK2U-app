import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const ContentMetrics = ({ metrics = {} }) => {
  const {
    totalViews = 0,
    totalArticles = 0,
    publishedArticles = 0,
    draftArticles = 0,
    categoryData = [],
    popularContent = [],
    engagementData = []
  } = metrics;

  const statusData = [
    { name: 'Publicados', value: publishedArticles, color: '#10B981' },
    { name: 'Borradores', value: draftArticles, color: '#F59E0B' }
  ];

  const COLORS = ['#2563EB', '#059669', '#DC2626', '#7C3AED', '#F59E0B'];

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-card p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Artículos</p>
              <p className="text-2xl font-bold text-foreground">{totalArticles}</p>
            </div>
            <div className="p-3 bg-primary/10 rounded-full">
              <Icon name="DocumentTextIcon" size={24} className="text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-card p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Publicados</p>
              <p className="text-2xl font-bold text-foreground">{publishedArticles}</p>
            </div>
            <div className="p-3 bg-success/10 rounded-full">
              <Icon name="CheckCircleIcon" size={24} className="text-success" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-card p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Borradores</p>
              <p className="text-2xl font-bold text-foreground">{draftArticles}</p>
            </div>
            <div className="p-3 bg-warning/10 rounded-full">
              <Icon name="PencilIcon" size={24} className="text-warning" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-card p-6 shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total Vistas</p>
              <p className="text-2xl font-bold text-foreground">{totalViews?.toLocaleString()}</p>
            </div>
            <div className="p-3 bg-accent/10 rounded-full">
              <Icon name="EyeIcon" size={24} className="text-accent" />
            </div>
          </div>
        </div>
      </div>
      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Category Distribution */}
        <div className="bg-card border border-border rounded-card p-6 shadow-card">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
            Distribución por Categoría
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis 
                  dataKey="name" 
                  stroke="#64748B"
                  fontSize={12}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="articles" fill="#2563EB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-card border border-border rounded-card p-6 shadow-card">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
            Estado de Artículos
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center space-x-4 mt-4">
            {statusData?.map((item, index) => (
              <div key={index} className="flex items-center">
                <div 
                  className="w-3 h-3 rounded-full mr-2"
                  style={{ backgroundColor: item?.color }}
                />
                <span className="text-sm text-muted-foreground">
                  {item?.name}: {item?.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Popular Content */}
      <div className="bg-card border border-border rounded-card p-6 shadow-card">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
          Contenido Más Popular
        </h3>
        <div className="space-y-3">
          {popularContent?.map((content, index) => (
            <div key={content?.id} className="flex items-center justify-between p-3 bg-muted rounded-button">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{content?.title}</p>
                  <p className="text-xs text-muted-foreground">{content?.category}</p>
                </div>
              </div>
              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Icon name="EyeIcon" size={16} className="mr-1" />
                  {content?.views?.toLocaleString()}
                </div>
                <div className="flex items-center">
                  <Icon name="HeartIcon" size={16} className="mr-1" />
                  {content?.likes || 0}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Engagement Trends */}
      {engagementData?.length > 0 && (
        <div className="bg-card border border-border rounded-card p-6 shadow-card">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
            Tendencias de Engagement
          </h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={engagementData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="date" stroke="#64748B" fontSize={12} />
                <YAxis stroke="#64748B" fontSize={12} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: '#FFFFFF',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="views" fill="#2563EB" name="Vistas" radius={[4, 4, 0, 0]} />
                <Bar dataKey="interactions" fill="#059669" name="Interacciones" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
};

ContentMetrics.propTypes = {
  metrics: PropTypes?.shape({
    totalViews: PropTypes?.number,
    totalArticles: PropTypes?.number,
    publishedArticles: PropTypes?.number,
    draftArticles: PropTypes?.number,
    categoryData: PropTypes?.arrayOf(PropTypes?.shape({
      name: PropTypes?.string?.isRequired,
      articles: PropTypes?.number?.isRequired
    })),
    popularContent: PropTypes?.arrayOf(PropTypes?.shape({
      id: PropTypes?.oneOfType([PropTypes?.string, PropTypes?.number])?.isRequired,
      title: PropTypes?.string?.isRequired,
      category: PropTypes?.string?.isRequired,
      views: PropTypes?.number?.isRequired,
      likes: PropTypes?.number
    })),
    engagementData: PropTypes?.arrayOf(PropTypes?.shape({
      date: PropTypes?.string?.isRequired,
      views: PropTypes?.number?.isRequired,
      interactions: PropTypes?.number?.isRequired
    }))
  })
};

export default ContentMetrics;