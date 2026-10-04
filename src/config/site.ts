export const SITE = {
  name: 'sdlreo.com',
  title: 'sdlreo.com | Premium Domain for Sale | SDL REO Scottsdale',
  description:
    'sdlreo.com for sale — premium REO domain for Scottsdale bank-owned, foreclosure & motivated-seller real estate. Confidential inquiry, secure Escrow.com transfer. Inquire now — 1 of 1 asset.',
  url: 'https://sdlreo.com/',
  email: 'sales@desertrich.com',
  locale: 'en_US',
  location: 'Scottsdale, Arizona',
  keywords:
    'buy REO domains, sdlreo.com for sale, premium domain names, Scottsdale REO domain, bank-owned domain for sale, foreclosure domain, investment domains, brandable domains, expired domains, domain marketplace',
  googleSiteVerification: '0OMNnyaK-OpvabM-rxF22UYvaBR2BP54k9Kgrqx5blQ',
} as const;

export const CF_IMAGES = {
  accountHash: '-sPAUAWeA405NiWJ0SNIQA',
  heroImageId: '4a362e58-fd71-4492-7b91-c6450666d200',
} as const;

export function cfImageUrl(imageId: string, variant = 'public'): string {
  return `https://imagedelivery.net/${CF_IMAGES.accountHash}/${imageId}/${variant}`;
}

export const OG_IMAGE = cfImageUrl(CF_IMAGES.heroImageId);

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent('sdlreo.com Domain Acquisition Inquiry')}&body=${encodeURIComponent('Hello,\n\nI am interested in acquiring sdlreo.com.\n\nIntended use:\nBudget range:\n\nThank you.')}`;

/** Editorial domain assessment used in Product structured data. */
export const DOMAIN_PRODUCT = {
  reviewAuthor: 'Desert Rich Domain Group',
  editorialRating: 5,
  /** Set when a public list price is published on the acquisition section. */
  listPrice: null as number | null,
  priceCurrency: 'USD',
  priceValidUntil: '2027-07-07',
} as const;
