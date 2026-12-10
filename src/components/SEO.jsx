import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const DEFAULT_TITLE = 'Buy Premium Gifts & Luxury Hampers Online – Modi Creations';
const DEFAULT_DESCRIPTION = 'Buy bespoke luxury gift hampers and curated celebration boxes online from Modi Creations. Handcrafted for weddings, Diwali, anniversaries, corporate milestones, and bespoke gifting across India.';
const DEFAULT_KEYWORDS = 'luxury gift hampers, bespoke hampers, premium gifts, diwali gifting, corporate gifts, wedding favors, modi creations, patiala hampers, luxury gifts india';
const DEFAULT_IMAGE = '/images/modi_logo_transparent.png';
const SITE_NAME = 'Modi Creations';

export default function SEO({
  title,
  description,
  keywords,
  image,
  type = 'website',
  schema = null,
  canonicalUrl = null
}) {
  const location = useLocation();

  useEffect(() => {
    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://modient93.com';
    const currentUrl = canonicalUrl || `${origin}${location.pathname}`;
    const fullTitle = title
      ? (title.includes('Modi Creations') ? title : `${title} | Modi Creations`)
      : DEFAULT_TITLE;
    const finalDescription = description || DEFAULT_DESCRIPTION;
    const finalKeywords = keywords || DEFAULT_KEYWORDS;
    const finalImage = image
      ? (image.startsWith('http') ? image : `${origin}${image.startsWith('/') ? image : '/' + image}`)
      : `${origin}${DEFAULT_IMAGE}`;

    document.title = fullTitle;

    const setMeta = (attributeName, attributeValue, content) => {
      let element = document.querySelector(`meta[${attributeName}="${attributeValue}"]`);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attributeName, attributeValue);
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('name', 'description', finalDescription);
    setMeta('name', 'keywords', finalKeywords);
    setMeta('name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');

    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', finalDescription);
    setMeta('property', 'og:url', currentUrl);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:image', finalImage);
    setMeta('property', 'og:locale', 'en_IN');

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', finalDescription);
    setMeta('name', 'twitter:image', finalImage);

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', currentUrl);

    let jsonLdScript = document.getElementById('seo-schema-jsonld');
    if (schema) {
      if (!jsonLdScript) {
        jsonLdScript = document.createElement('script');
        jsonLdScript.id = 'seo-schema-jsonld';
        jsonLdScript.type = 'application/ld+json';
        document.head.appendChild(jsonLdScript);
      }
      jsonLdScript.textContent = JSON.stringify(schema);
    } else if (jsonLdScript) {
      jsonLdScript.remove();
    }
  }, [title, description, keywords, image, type, schema, canonicalUrl, location.pathname]);

  return null;
}
