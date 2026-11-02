import React, { useEffect } from 'react';
import { siteConfig } from '../data/mockData.js';

interface SEOProps {
  title?: string;
  description?: string;
}

export const SEO: React.FC<SEOProps> = ({ title, description }) => {
  const fullTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} - Luxury Hotel & Suites in Awka, Anambra State`;
  const metaDescription =
    description ||
    'Experience refined comfort, opulent suites, exquisite dining, and world-class hospitality at Emahlen Suites, located near Kwata Junction, Awka.';

  useEffect(() => {
    document.title = fullTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', metaDescription);
    }
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) {
      ogTitle.setAttribute('content', fullTitle);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) {
      ogDesc.setAttribute('content', metaDescription);
    }
  }, [fullTitle, metaDescription]);

  return null;
};
