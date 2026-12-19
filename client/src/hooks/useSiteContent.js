import { useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { fallbackData } from '../data/fallbackData';

export const useSiteContent = () => {
  const [content, setContent] = useState(fallbackData);
  const apiBaseUrl = useMemo(() => {
    if (import.meta.env.VITE_API_URL !== undefined) {
      return import.meta.env.VITE_API_URL;
    }
    return import.meta.env.DEV ? 'http://localhost:5000' : '';
  }, []);

  const mergeContent = (apiData) => {
    if (!apiData || typeof apiData !== 'object') return fallbackData;
    const apiServices = Array.isArray(apiData.services) ? apiData.services : [];
    const fallbackServices = Array.isArray(fallbackData.services) ? fallbackData.services : [];

    const existingSlugs = new Set(apiServices.map((s) => s.slug || s.title));
    const mergedServices = [...apiServices];
    fallbackServices.forEach((fbService) => {
      if (!existingSlugs.has(fbService.slug) && !existingSlugs.has(fbService.title)) {
        mergedServices.push(fbService);
      }
    });

    return {
      ...fallbackData,
      ...apiData,
      hero: {
        ...(fallbackData?.hero || {}),
        ...(apiData?.hero || {}),
        backgroundImage: apiData?.hero?.backgroundImage || fallbackData?.hero?.backgroundImage || 'hero.jpeg'
      },
      services: mergedServices
    };
  };

  useEffect(() => {
    const shouldFetchCms = import.meta.env.VITE_ENABLE_CMS_FETCH === 'true'
      || window.location.pathname.startsWith('/admin')
      || Boolean(localStorage.getItem('cmpf_admin_token'));
    if (!shouldFetchCms) return;

    const loadContent = async () => {
      try {
        const response = await axios.get(`${apiBaseUrl}/api/site-content`);
        setContent(mergeContent(response.data));
      } catch (error) {
        console.error('Using fallback content due to API error:', error.message);
      }
    };

    loadContent();
  }, [apiBaseUrl]);

  return { content, apiBaseUrl };
};

