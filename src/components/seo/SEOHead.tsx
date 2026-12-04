import { useEffect } from 'react';

interface SEOHeadProps {
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'product';
  structuredData?: object | object[];
  noIndex?: boolean;
}

export function SEOHead({
  title,
  description,
  keywords,
  canonicalUrl,
  ogImage = '/og-image.png',
  ogType = 'website',
  structuredData,
  noIndex = false,
}: SEOHeadProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Helper to update or create meta tags
    const setMeta = (name: string, content: string, isProperty = false) => {
      const attr = isProperty ? 'property' : 'name';
      let tag = document.querySelector(`meta[${attr}="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    // Standard meta tags
    setMeta('description', description);
    if (keywords) setMeta('keywords', keywords);
    if (noIndex) setMeta('robots', 'noindex, nofollow');

    // Open Graph tags
    setMeta('og:title', title, true);
    setMeta('og:description', description, true);
    setMeta('og:type', ogType, true);
    setMeta('og:image', ogImage, true);
    if (canonicalUrl) setMeta('og:url', canonicalUrl, true);

    // Twitter Card tags
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', title);
    setMeta('twitter:description', description);
    setMeta('twitter:image', ogImage);

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (canonicalUrl) {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }

    // Structured Data (JSON-LD)
    // Remove existing structured data scripts
    const existingScripts = document.querySelectorAll('script[data-seo-structured]');
    existingScripts.forEach(script => script.remove());

    if (structuredData) {
      const dataArray = Array.isArray(structuredData) ? structuredData : [structuredData];
      dataArray.forEach((data, index) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-structured', `${index}`);
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
      });
    }

    // Cleanup function
    return () => {
      const structuredScripts = document.querySelectorAll('script[data-seo-structured]');
      structuredScripts.forEach(script => script.remove());
    };
  }, [title, description, keywords, canonicalUrl, ogImage, ogType, structuredData, noIndex]);

  return null;
}

// Structured Data Generators
export const structuredData = {
  organization: () => ({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'SobhaPro',
    url: 'https://sobhapro.com',
    logo: 'https://sobhapro.com/og-image.png',
    description: 'Premium cross-border property advisory connecting investors between Sri Lanka and UAE. Expert Sobha property investment guidance.',
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: '+94-77-393-8453',
        contactType: 'sales',
        areaServed: ['LK', 'AE'],
        availableLanguage: ['English', 'Arabic', 'Sinhala'],
      },
    ],
    sameAs: [
      'https://www.linkedin.com/company/sobhapro/about/',
      'https://www.instagram.com/sobhapro',
      'https://www.tiktok.com/@sobhapro',
    ],
    address: [
      {
        '@type': 'PostalAddress',
        addressLocality: 'Dubai',
        addressCountry: 'AE',
      },
      {
        '@type': 'PostalAddress',
        addressLocality: 'Colombo',
        addressCountry: 'LK',
      },
    ],
  }),

  localBusiness: (location: 'dubai' | 'colombo') => ({
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: location === 'dubai' ? 'SobhaPro Dubai' : 'SobhaPro Sri Lanka',
    image: 'https://sobhapro.com/og-image.png',
    url: 'https://sobhapro.com',
    telephone: '+94-77-393-8453',
    email: 'surah.sobhapro@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: location === 'dubai' ? 'Dubai' : 'Colombo',
      addressCountry: location === 'dubai' ? 'AE' : 'LK',
    },
    geo: location === 'dubai' 
      ? { '@type': 'GeoCoordinates', latitude: 25.2048, longitude: 55.2708 }
      : { '@type': 'GeoCoordinates', latitude: 6.9271, longitude: 79.8612 },
    areaServed: location === 'dubai' 
      ? ['Dubai Marina', 'Palm Jumeirah', 'Business Bay', 'Downtown Dubai', 'JBR', 'DIFC']
      : ['Colombo', 'Galle Face', 'Kollupitiya', 'Galle'],
    priceRange: '$$$',
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '18:00',
    },
  }),

  breadcrumb: (items: { name: string; url: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }),

  service: (name: string, description: string) => ({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    provider: {
      '@type': 'Organization',
      name: 'SobhaPro',
      url: 'https://sobhapro.com',
    },
    areaServed: ['Sri Lanka', 'United Arab Emirates'],
    serviceType: 'Property Investment Advisory',
  }),

  realEstateListing: (property: {
    id: string;
    title: string;
    description?: string;
    price: number;
    location: string;
    propertyType: string;
    bedrooms?: number;
    bathrooms?: number;
    sqft?: number;
    imageUrl?: string;
    amenities?: string[];
  }) => ({
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.description || `${property.title} - Premium ${property.propertyType} in ${property.location}`,
    url: `https://sobhapro.com/property/${property.id}`,
    image: property.imageUrl || 'https://sobhapro.com/og-image.png',
    datePosted: new Date().toISOString(),
    offers: {
      '@type': 'Offer',
      price: property.price,
      priceCurrency: 'AED',
      availability: 'https://schema.org/InStock',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.location,
    },
    numberOfRooms: property.bedrooms,
    numberOfBathroomsTotal: property.bathrooms,
    floorSize: property.sqft ? {
      '@type': 'QuantitativeValue',
      value: property.sqft,
      unitCode: 'FTK',
    } : undefined,
    amenityFeature: property.amenities?.map(amenity => ({
      '@type': 'LocationFeatureSpecification',
      name: amenity,
    })),
  }),

  faq: (questions: { question: string; answer: string }[]) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(q => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: q.answer,
      },
    })),
  }),

  webpage: (name: string, description: string, url: string) => ({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name,
    description,
    url,
    isPartOf: {
      '@type': 'WebSite',
      name: 'SobhaPro',
      url: 'https://sobhapro.com',
    },
    publisher: {
      '@type': 'Organization',
      name: 'SobhaPro',
      logo: 'https://sobhapro.com/og-image.png',
    },
  }),
};
