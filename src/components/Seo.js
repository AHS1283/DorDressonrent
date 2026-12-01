// src/components/Seo.js
// One reusable component for every page's <title>, description, canonical,
// Open Graph / Twitter tags and JSON-LD. Needs <HelmetProvider> (already in App.js).
//
// Usage:
//   <Seo
//     title="Privacy Policy | DOR Dress On Rent"
//     description="..."
//     path="/privacy"                // -> canonical https://www.dordressonrent.com/privacy
//     keywords="a, b, c"             // optional
//     image="/og-image.jpg"          // optional (relative or absolute)
//     type="website"                 // or "article"
//     noindex                        // optional: keeps the page out of Google
//     jsonLd={[ ... ]}               // optional: object or array of objects
//   >
//     {/* optional extra <meta> tags (no fragments) */}
//   </Seo>

import React from "react";
import { Helmet } from "react-helmet-async";

export const SITE_URL = "https://www.dordressonrent.com";
export const SITE_NAME = "DOR Dress On Rent";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;

const toAbsolute = (url) => {
  if (!url) return url;
  if (/^https?:\/\//i.test(url)) return url;
  return `${SITE_URL}${url.startsWith("/") ? "" : "/"}${url}`;
};

/** Builds a BreadcrumbList JSON-LD object. items: [{ name, path }] */
export function breadcrumbLd(items = []) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: toAbsolute(item.path),
    })),
  };
}

export default function Seo({
  title,
  description,
  keywords,
  path,
  canonical,
  image,
  type = "website",
  noindex = false,
  jsonLd,
  children,
}) {
  const url = canonical || (path !== undefined ? toAbsolute(path) : undefined);
  const ogImage = toAbsolute(image || DEFAULT_OG_IMAGE);
  const ld = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <title>{title}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content={noindex ? "noindex, nofollow, noarchive" : "index, follow, max-image-preview:large"}
      />
      {url && <link rel="canonical" href={url} />}

      {/* Open Graph (Facebook / WhatsApp / LinkedIn) */}
      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:title" content={title} />
      {description && <meta property="og:description" content={description} />}
      {url && <meta property="og:url" content={url} />}
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={ogImage} />

      {/* Structured data */}
      {ld.map((obj, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(obj)}
        </script>
      ))}

      {children}
    </Helmet>
  );
}