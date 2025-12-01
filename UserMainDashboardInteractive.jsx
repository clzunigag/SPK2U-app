'use client';

import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import Header from '@/components/common/Header';
import HealthArticleCard from './HealthArticleCard';
import QuickAccessWidget from './QuickAccessWidget';
import SearchBar from './SearchBar';
import ConsultationButton from './ConsultationButton';
import WelcomeHeader from './WelcomeHeader';
import HealthTipsWidget from './HealthTipsWidget';
import UserStatusFeed from './UserStatusFeed';
import AdSense from '@/components/adsense/AdSense';
import Icon from '@/components/ui/AppIcon';

const UserMainDashboardInteractive = ({ initialData }) => {
  const [articles, setArticles] = useState(initialData?.articles);
  const [filteredArticles, setFilteredArticles] = useState(initialData?.articles);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = (term) => {
    setSearchTerm(term);
    filterArticles(term, selectedCategory);
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
    filterArticles(searchTerm, category);
  };

  const filterArticles = (term, category) => {
    let filtered = articles;

    if (category !== 'all') {
      filtered = filtered?.filter(article => 
        article?.category?.toLowerCase() === category?.toLowerCase()
      );
    }

    if (term) {
      filtered = filtered?.filter(article =>
        article?.title?.toLowerCase()?.includes(term?.toLowerCase()) ||
        article?.summary?.toLowerCase()?.includes(term?.toLowerCase())
      );
    }

    setFilteredArticles(filtered);
  };

  const loadMoreArticles = () => {
    setIsLoading(true);
    // Simulate loading more articles
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      // Update unread count or other real-time data
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Header 
        userRole="patient" 
        isAuthenticated={true} 
        userName={initialData?.user?.name}
        notificationCount={initialData?.unreadCount}
      />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <WelcomeHeader 
          userName={initialData?.user?.name}
          lastLogin={initialData?.user?.lastLogin}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-6">
            {/* Top Advertisement Space */}
            <div className="w-full">
              <AdSense
                adClient={process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-demo"}
                adSlot="1234567890"
                adFormat="rectangle"
                adStyle={{ minHeight: '120px' }}
              />
            </div>

            {/* Search and Filters */}
            <div className="space-y-4">
              <SearchBar onSearch={handleSearch} />
              
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => handleCategoryFilter('all')}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === 'all' ?'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105' :'bg-white/80 backdrop-blur text-gray-600 hover:bg-white hover:shadow-md border border-gray-200'
                  }`}
                >
                  ✨ Todos
                </button>
                {initialData?.categories?.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryFilter(category)}
                    className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg transform scale-105'
                        : 'bg-white/80 backdrop-blur text-gray-600 hover:bg-white hover:shadow-md border border-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredArticles?.map((article, index) => (
                <React.Fragment key={article?.id}>
                  <HealthArticleCard article={article} />
                  {/* Middle Advertisement after 3rd article */}
                  {index === 2 && (
                    <div className="md:col-span-2">
                      <AdSense
                        adClient={process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-demo"}
                        adSlot="0987654321"
                        adFormat="horizontal"
                        adStyle={{ minHeight: '90px' }}
                      />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Load More Button */}
            {filteredArticles?.length > 0 && (
              <div className="text-center">
                <button
                  onClick={loadMoreArticles}
                  disabled={isLoading}
                  className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-200 disabled:opacity-50 shadow-lg transform hover:scale-105"
                >
                  {isLoading ? (
                    <>
                      <Icon name="ArrowPathIcon" size={20} className="animate-spin" />
                      <span>Cargando más contenido...</span>
                    </>
                  ) : (
                    <>
                      <span>Descubre más contenido</span>
                      <Icon name="ChevronDownIcon" size={20} />
                    </>
                  )}
                </button>
              </div>
            )}

            {/* No Results */}
            {filteredArticles?.length === 0 && (
              <div className="text-center py-12 bg-white/50 backdrop-blur rounded-2xl border border-white/20">
                <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="MagnifyingGlassIcon" size={32} className="text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  ¡Ups! No encontramos nada
                </h3>
                <p className="text-gray-600">
                  Prueba con otros términos o explora nuestras categorías
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* User Status Feed - Public Updates */}
            <UserStatusFeed statusUpdates={initialData?.statusUpdates} />
            
            <QuickAccessWidget 
              title="🚀 Acceso Rápido"
              items={initialData?.quickAccessItems}
            />
            
            {/* Sidebar Advertisement */}
            <div className="sticky top-4">
              <AdSense
                adClient={process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-demo"}
                adSlot="5432109876"
                adFormat="vertical"
                adStyle={{ minHeight: '300px' }}
              />
            </div>
            
            <HealthTipsWidget tips={initialData?.healthTips} />
          </div>
        </div>
      </main>
      <ConsultationButton 
        hasActiveChat={initialData?.hasActiveChat}
        unreadCount={initialData?.unreadCount}
      />
    </div>
  );
};

UserMainDashboardInteractive.propTypes = {
  initialData: PropTypes?.shape({
    user: PropTypes?.shape({
      name: PropTypes?.string?.isRequired,
      lastLogin: PropTypes?.string
    })?.isRequired,
    articles: PropTypes?.array?.isRequired,
    categories: PropTypes?.array?.isRequired,
    quickAccessItems: PropTypes?.array?.isRequired,
    healthTips: PropTypes?.array?.isRequired,
    statusUpdates: PropTypes?.array?.isRequired,
    hasActiveChat: PropTypes?.bool?.isRequired,
    unreadCount: PropTypes?.number?.isRequired
  })?.isRequired
};

export default UserMainDashboardInteractive;