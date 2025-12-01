'use client';

import { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';

const AdSense = ({ adClient, adSlot, adFormat = 'auto', adLayout, adStyle = {} }) => {
  const adRef = useRef(null);
  const [isAdInitialized, setIsAdInitialized] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const initializeAd = () => {
      // Check if element exists and AdSense script is loaded
      if (!adRef?.current || !window?.adsbygoogle || isAdInitialized) {
        return;
      }

      // Check if the ad element already has ads
      const adElement = adRef?.current;
      const hasExistingAd = adElement?.getAttribute('data-adsbygoogle-status');
      
      if (hasExistingAd) {
        console.warn('AdSense: Ad already initialized for this element');
        setIsAdInitialized(true);
        return;
      }

      try {
        // Push ad configuration to AdSense
        (window.adsbygoogle = window.adsbygoogle || [])?.push({});
        setIsAdInitialized(true);
        setHasError(false);
        console.log('AdSense: Ad initialized successfully');
      } catch (error) {
        console.error('AdSense initialization error:', error);
        setHasError(true);
      }
    };

    // Delay initialization to ensure DOM is ready
    const timer = setTimeout(initializeAd, 100);

    return () => {
      clearTimeout(timer);
    };
  }, [isAdInitialized]);

  // Reset initialization when component unmounts or key props change
  useEffect(() => {
    setIsAdInitialized(false);
    setHasError(false);
  }, [adSlot, adClient]);

  if (hasError) {
    return (
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 text-center text-purple-600 text-sm rounded-2xl border border-purple-100">
        <div className="animate-pulse">
          <div className="text-xl mb-2">🎯</div>
          <p className="font-medium">Espacio Publicitario</p>
          <p className="text-xs text-purple-400 mt-1">Contenido patrocinado</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
      <ins
        ref={adRef}
        className="adsbygoogle block"
        style={{ display: 'block', ...adStyle }}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-ad-layout={adLayout}
        data-full-width-responsive="true"
      />
    </div>
  );
};

AdSense.propTypes = {
  adClient: PropTypes?.string?.isRequired,
  adSlot: PropTypes?.string?.isRequired,
  adFormat: PropTypes?.string,
  adLayout: PropTypes?.string,
  adStyle: PropTypes?.object
};

export default AdSense;