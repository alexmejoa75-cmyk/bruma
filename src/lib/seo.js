import snapshot from '../data/contenido.json';
import { google, instagramUrl, fudoUrl, placeId } from '../data/static.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export function jsonLd() {
  const site = __SITE__ || undefined;
  const b = snapshot.settings.business;
  const cats = snapshot.categories;
  const menu = {
    '@type': 'Menu',
    name: 'Carta de BRUMA Bakery',
    inLanguage: 'es-AR',
    url: site ? `${site}/#menu` : undefined,
    hasMenuSection: cats.map((c) => ({
      '@type': 'MenuSection',
      name: c.name,
      hasMenuItem: snapshot.products
        .filter((p) => p.category_id === c.id)
        .map((p) => ({
          '@type': 'MenuItem',
          name: p.name,
          description: p.description || undefined,
          offers: p.price != null ? { '@type': 'Offer', price: String(p.price), priceCurrency: 'ARS' } : undefined
        }))
    }))
  };
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Bakery',
    '@id': site ? `${site}/#bakery` : undefined,
    name: b.name,
    alternateName: ['Bruma Bakery', 'BRUMA- Bakery Gluten Free', 'Somos Bruma'],
    slogan: 'The original brumi bakers!',
    description:
      'Panadería, pastelería y cafetería sin gluten (sin TACC) en el Quo Container Center de Ingeniero Maschwitz, Escobar: medialunas, chipa, cookies, tortas y panes por pedido.',
    url: site ? `${site}/` : undefined,
    image: site ? `${site}/og.jpg` : undefined,
    telephone: b.phone_e164,
    email: b.email || undefined,
    servesCuisine: ['Panadería sin gluten', 'Pastelería sin gluten', 'Cafetería'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${b.street}, ${b.venue}`,
      addressLocality: b.locality,
      addressRegion: b.region,
      postalCode: b.postal_code,
      addressCountry: 'AR'
    },
    geo: { '@type': 'GeoCoordinates', latitude: google.geo.lat, longitude: google.geo.lng },
    hasMap: google.mapsUrl,
    containedInPlace: { '@type': 'ShoppingCenter', name: 'Quo Container Center', address: 'Mendoza 1667, Ingeniero Maschwitz' },
    areaServed: ['Ingeniero Maschwitz', 'Escobar', 'Zona Norte del Gran Buenos Aires'],
    openingHoursSpecification: b.hours.map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: DAYS[h.day], opens: h.open, closes: h.close })),
    sameAs: [instagramUrl, google.mapsUrl, fudoUrl],
    hasMenu: menu,
    identifier: placeId ? { '@type': 'PropertyValue', propertyID: 'GooglePlaceID', value: placeId } : undefined
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function head() {
  const site = __SITE__;
  const tags = [];
  tags.push(`<meta name="robots" content="${__INDEXABLE__ ? 'index, follow, max-image-preview:large' : 'noindex, nofollow'}" />`);
  if (site) {
    tags.push(`<link rel="canonical" href="${esc(site)}/" />`);
    tags.push(`<meta property="og:url" content="${esc(site)}/" />`);
    tags.push(`<meta property="og:image" content="${esc(site)}/og.jpg" />`);
  } else tags.push('<meta property="og:image" content="/og.jpg" />');
  tags.push('<meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />');
  tags.push('<meta property="og:image:alt" content="BRUMA Bakery Gluten Free, Ingeniero Maschwitz" />');
  tags.push('<meta name="geo.region" content="AR-B" /><meta name="geo.placename" content="Ingeniero Maschwitz, Buenos Aires" />');
  tags.push(`<meta name="geo.position" content="${google.geo.lat};${google.geo.lng}" /><meta name="ICBM" content="${google.geo.lat}, ${google.geo.lng}" />`);
  tags.push(`<script type="application/ld+json">${jsonLd()}</script>`);
  return tags.join('\n    ');
}
