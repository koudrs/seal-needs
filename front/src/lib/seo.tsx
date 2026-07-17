import { useEffect } from "react";

export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  locale?: string;
  alternateLocales?: { locale: string; url: string }[];
  ogImage?: string;
  ogType?: "website" | "article" | "product";
  twitterCard?: "summary" | "summary_large_image";
  noIndex?: boolean;
  structuredData?: object | object[];
}

export function useSEO(config: SEOConfig) {
  useEffect(() => {
    document.title = config.title;

    const setMeta = (name: string, content: string, property = false) => {
      const attr = property ? "property" : "name";
      let meta = document.querySelector(`meta[${attr}="${name}"]`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute(attr, name);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", content);
    };

    const setLink = (rel: string, href: string, extra?: Record<string, string>) => {
      let link = document.querySelector(`link[rel="${rel}"]${extra?.hreflang ? `[hreflang="${extra.hreflang}"]` : ""}`) as HTMLLinkElement;
      if (!link) {
        link = document.createElement("link");
        link.rel = rel;
        document.head.appendChild(link);
      }
      link.href = href;
      if (extra) {
        Object.entries(extra).forEach(([k, v]) => link.setAttribute(k, v));
      }
    };

    setMeta("description", config.description);
    setMeta("keywords", config.keywords.join(", "));

    setMeta("og:title", config.title, true);
    setMeta("og:description", config.description, true);
    setMeta("og:type", config.ogType || "website", true);
    setMeta("og:locale", config.locale || "es_PA", true);
    if (config.ogImage) setMeta("og:image", config.ogImage, true);
    if (config.canonical) {
      setMeta("og:url", config.canonical, true);
      setLink("canonical", config.canonical);
    }

    setMeta("twitter:card", config.twitterCard || "summary_large_image");
    setMeta("twitter:title", config.title);
    setMeta("twitter:description", config.description);
    if (config.ogImage) setMeta("twitter:image", config.ogImage);

    if (config.noIndex) {
      setMeta("robots", "noindex, nofollow");
    } else {
      setMeta("robots", "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1");
    }

    config.alternateLocales?.forEach(({ locale, url }) => {
      setLink("alternate", url, { hreflang: locale });
    });

    if (config.structuredData) {
      const existing = document.querySelector('script[data-seo="structured-data"]');
      if (existing) existing.remove();

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo", "structured-data");
      const data = Array.isArray(config.structuredData) ? config.structuredData : [config.structuredData];
      script.textContent = JSON.stringify(data.length === 1 ? data[0] : data);
      document.head.appendChild(script);
    }
  }, [config]);
}

export const createOrganizationSchema = (name: string, url: string, logo?: string, phone?: string) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name,
  url,
  ...(logo && { logo }),
  ...(phone && { telephone: phone }),
  contactPoint: phone ? {
    "@type": "ContactPoint",
    telephone: phone,
    contactType: "customer service",
    availableLanguage: ["Spanish", "English"],
  } : undefined,
});

export const createLocalBusinessSchema = (config: {
  name: string;
  url: string;
  phone: string;
  address?: { street?: string; city: string; region: string; country: string; postalCode?: string };
  geo?: { lat: number; lng: number };
  openingHours?: string[];
  priceRange?: string;
  description: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${config.url}#business`,
  name: config.name,
  url: config.url,
  telephone: config.phone,
  description: config.description,
  ...(config.address && {
    address: {
      "@type": "PostalAddress",
      streetAddress: config.address.street,
      addressLocality: config.address.city,
      addressRegion: config.address.region,
      addressCountry: config.address.country,
      postalCode: config.address.postalCode,
    },
  }),
  ...(config.geo && {
    geo: {
      "@type": "GeoCoordinates",
      latitude: config.geo.lat,
      longitude: config.geo.lng,
    },
  }),
  ...(config.openingHours && { openingHours: config.openingHours }),
  ...(config.priceRange && { priceRange: config.priceRange }),
});

export const createServiceSchema = (config: {
  name: string;
  description: string;
  provider: string;
  providerUrl: string;
  serviceType: string;
  areaServed?: string[];
}) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: config.name,
  description: config.description,
  serviceType: config.serviceType,
  provider: {
    "@type": "Organization",
    name: config.provider,
    url: config.providerUrl,
  },
  ...(config.areaServed && { areaServed: config.areaServed.map(a => ({ "@type": "Country", name: a })) }),
});

export const createWebApplicationSchema = (config: {
  name: string;
  description: string;
  url: string;
  applicationCategory: string;
  operatingSystem?: string;
  offers?: { price: string; priceCurrency: string };
}) => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: config.name,
  description: config.description,
  url: config.url,
  applicationCategory: config.applicationCategory,
  operatingSystem: config.operatingSystem || "All",
  ...(config.offers && {
    offers: {
      "@type": "Offer",
      price: config.offers.price,
      priceCurrency: config.offers.priceCurrency,
    },
  }),
});

export const createFAQSchema = (faqs: { question: string; answer: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
});

export const createBreadcrumbSchema = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: item.url,
  })),
});

export const createHowToSchema = (config: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
  totalTime?: string;
}) => ({
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: config.name,
  description: config.description,
  ...(config.totalTime && { totalTime: config.totalTime }),
  step: config.steps.map((step, i) => ({
    "@type": "HowToStep",
    position: i + 1,
    name: step.name,
    text: step.text,
  })),
});
