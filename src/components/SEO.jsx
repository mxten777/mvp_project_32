import React from 'react';

/**
 * Custom hook for managing document head
 */
const useDocumentHead = () => {
  const updateTitle = (title) => {
    document.title = title;
  };
  
  const updateMeta = (name, content, property = false) => {
    const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
    let meta = document.querySelector(selector);
    
    if (!meta) {
      meta = document.createElement('meta');
      if (property) {
        meta.setAttribute('property', name);
      } else {
        meta.setAttribute('name', name);
      }
      document.head.appendChild(meta);
    }
    
    meta.setAttribute('content', content);
  };
  
  const updateLink = (rel, href) => {
    let link = document.querySelector(`link[rel="${rel}"]`);
    
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', rel);
      document.head.appendChild(link);
    }
    
    link.setAttribute('href', href);
  };
  
  const addStructuredData = (data) => {
    // Remove existing structured data script if exists
    const existingScript = document.querySelector('script[type="application/ld+json"]');
    if (existingScript) {
      existingScript.remove();
    }
    
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  };
  
  return { updateTitle, updateMeta, updateLink, addStructuredData };
};

/**
 * SEO Head component for managing page meta tags
 */
export const SEOHead = ({ 
  title,
  description,
  keywords,
  image,
  url,
  type = 'website',
  author,
  publishedTime,
  modifiedTime
}) => {
  const { updateTitle, updateMeta, updateLink } = useDocumentHead();
  
  React.useEffect(() => {
    const siteTitle = '복지용품 대여 서비스';
    const siteUrl = 'https://welfare-rental.gov.kr';
    const defaultImage = '/og-image.jpg';
    
    const fullTitle = title ? `${title} | ${siteTitle}` : siteTitle;
    const fullUrl = url ? `${siteUrl}${url}` : siteUrl;
    const fullImage = image ? `${siteUrl}${image}` : `${siteUrl}${defaultImage}`;
    
    // Update title
    updateTitle(fullTitle);
    
    // Update basic meta tags
    if (description) updateMeta('description', description);
    if (keywords) updateMeta('keywords', keywords);
    if (author) updateMeta('author', author);
    
    // Update Open Graph tags
    updateMeta('og:title', fullTitle, true);
    if (description) updateMeta('og:description', description, true);
    updateMeta('og:type', type, true);
    updateMeta('og:url', fullUrl, true);
    updateMeta('og:image', fullImage, true);
    updateMeta('og:site_name', siteTitle, true);
    
    if (publishedTime) updateMeta('article:published_time', publishedTime, true);
    if (modifiedTime) updateMeta('article:modified_time', modifiedTime, true);
    
    // Update Twitter tags
    updateMeta('twitter:card', 'summary_large_image');
    updateMeta('twitter:title', fullTitle);
    if (description) updateMeta('twitter:description', description);
    updateMeta('twitter:image', fullImage);
    
    // Update canonical URL
    updateLink('canonical', fullUrl);
  }, [title, description, keywords, image, url, type, author, publishedTime, modifiedTime, updateTitle, updateMeta, updateLink]);
  
  return null; // This component doesn't render anything
};

/**
 * Structured Data component for Rich Snippets
 */
export const StructuredData = ({ data }) => {
  const { addStructuredData } = useDocumentHead();
  
  React.useEffect(() => {
    if (data) {
      addStructuredData(data);
    }
  }, [data, addStructuredData]);
  
  return null;
};

/**
 * Service Schema for Government Services
 */
export const ServiceSchema = ({ 
  name, 
  description, 
  provider = '시군구청',
  areaServed = '시군구',
  serviceType,
  url,
  availableChannel
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "GovernmentService",
    "name": name,
    "description": description,
    "provider": {
      "@type": "GovernmentOrganization",
      "name": provider
    },
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": areaServed
    },
    "serviceType": serviceType,
    "url": url,
    ...(availableChannel && { "availableChannel": availableChannel })
  };
  
  return <StructuredData data={schema} />;
};

/**
 * Product Schema for rental items
 */
export const ProductSchema = ({ 
  name, 
  description, 
  image, 
  category = "복지용품",
  brand = "공공기관",
  availability = "InStock",
  priceCurrency = "KRW",
  price = "0"
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": name,
    "description": description,
    "image": image,
    "category": category,
    "brand": {
      "@type": "Brand",
      "name": brand
    },
    "offers": {
      "@type": "Offer",
      "availability": `https://schema.org/${availability}`,
      "priceCurrency": priceCurrency,
      "price": price
    }
  };
  
  return <StructuredData data={schema} />;
};

/**
 * Article Schema for news/updates
 */
export const ArticleSchema = ({ 
  headline, 
  description, 
  author, 
  datePublished, 
  dateModified, 
  image, 
  publisher = "시군구청"
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": headline,
    "description": description,
    "author": {
      "@type": "Person",
      "name": author
    },
    "publisher": {
      "@type": "Organization",
      "name": publisher
    },
    "datePublished": datePublished,
    "dateModified": dateModified,
    "image": image
  };
  
  return <StructuredData data={schema} />;
};

/**
 * FAQ Schema for frequently asked questions
 */
export const FAQSchema = ({ faqs }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  };
  
  return <StructuredData data={schema} />;
};

/**
 * Breadcrumb Schema for navigation
 */
export const BreadcrumbSchema = ({ items }) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
  
  return <StructuredData data={schema} />;
};

/**
 * Organization Schema for the government organization
 */
export const OrganizationSchema = ({ 
  name = "시군구청",
  description = "시군구 주민을 위한 복지 서비스 제공 기관",
  logo,
  url,
  telephone,
  address,
  contactPoint
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "GovernmentOrganization",
    "name": name,
    "description": description,
    "logo": logo,
    "url": url,
    "telephone": telephone,
    "address": address && {
      "@type": "PostalAddress",
      ...address
    },
    "contactPoint": contactPoint && {
      "@type": "ContactPoint",
      ...contactPoint
    }
  };
  
  return <StructuredData data={schema} />;
};

/**
 * Website Schema for the entire site
 */
export const WebsiteSchema = ({ 
  name = "복지용품 대여 서비스",
  url = "https://welfare-rental.gov.kr",
  description = "시군구 주민을 위한 복지용품과 공유 물품 대여 서비스",
  potentialAction
}) => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": name,
    "url": url,
    "description": description,
    "potentialAction": potentialAction || {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `${url}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  };
  
  return <StructuredData data={schema} />;
};

export default {
  SEOHead,
  StructuredData,
  ServiceSchema,
  ProductSchema,
  ArticleSchema,
  FAQSchema,
  BreadcrumbSchema,
  OrganizationSchema,
  WebsiteSchema
};