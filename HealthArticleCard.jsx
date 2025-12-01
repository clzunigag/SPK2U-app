import React from 'react';
import PropTypes from 'prop-types';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';

const HealthArticleCard = ({ article }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="relative h-48 overflow-hidden rounded-t-lg">
        <AppImage
          src={article?.image}
          alt={article?.imageAlt}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-primary text-primary-foreground text-xs font-medium px-2 py-1 rounded-full">
            {article?.category}
          </span>
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-muted-foreground">
            {formatDate(article?.publishDate)}
          </span>
          <div className="flex items-center space-x-1 text-xs text-muted-foreground">
            <Icon name="ClockIcon" size={14} />
            <span>{article?.readTime} min</span>
          </div>
        </div>
        
        <h3 className="text-lg font-heading font-semibold text-foreground mb-2 line-clamp-2">
          {article?.title}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
          {article?.summary}
        </p>
        
        <div className="flex items-center justify-between">
          <Link
            href={`/health-article/${article?.id}`}
            className="text-primary hover:text-primary/80 text-sm font-medium flex items-center space-x-1"
          >
            <span>Leer más</span>
            <Icon name="ArrowRightIcon" size={14} />
          </Link>
          
          <div className="flex items-center space-x-2">
            <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
              <Icon name="BookmarkIcon" size={16} />
            </button>
            <button className="p-1 text-muted-foreground hover:text-foreground transition-colors">
              <Icon name="ShareIcon" size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

HealthArticleCard.propTypes = {
  article: PropTypes?.shape({
    id: PropTypes?.number?.isRequired,
    title: PropTypes?.string?.isRequired,
    summary: PropTypes?.string?.isRequired,
    image: PropTypes?.string?.isRequired,
    imageAlt: PropTypes?.string?.isRequired,
    category: PropTypes?.string?.isRequired,
    publishDate: PropTypes?.string?.isRequired,
    readTime: PropTypes?.number?.isRequired
  })?.isRequired
};

export default HealthArticleCard;