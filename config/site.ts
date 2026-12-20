export const siteConfig = {
  name: 'MargeCV',
  shortName: 'MargeCV',
  domain: 'margecv.com',
  url: 'https://margecv.com',
  ogImage: 'https://margecv.com/api/og',
  description:
    'Free online CV maker with no account and no subscription: pick a layout, fill it in, download a clean PDF. Your CV never leaves your browser. Free printable planners too.',
  tagline: 'Free CV Maker – No Account, No Subscription',
  defaultTitle: 'MargeCV – Free CV Maker, PDF Without Subscription',
  social: {
    github: 'https://github.com/Marlodevfs/margecv',
  },
  contact: {
    email: 'support@margecv.com',
  },
  /** Buy Me a Coffee page (https://www.buymeacoffee.com/<slug>) */
  buyMeACoffee: 'donotkyc',
  /** Google Tag Manager container. Loaded ONLY after the visitor accepts cookies. */
  gtmId: 'GTM-K28N223R',
  /**
   * Legal notice (mentions légales). TO FILL IN before going commercial:
   * French law (LCEN art. 6) requires the publisher's identity on the site.
   * Empty fields are simply not displayed.
   */
  legal: {
    publisherName: '', // e.g. "Prénom Nom" or company name
    publisherStatus: '', // e.g. "Entrepreneur individuel – SIREN 123 456 789"
    publisherAddress: '', // postal address
    publicationDirector: '', // usually the publisher's name
    host: {
      name: 'Cloudflare, Inc.',
      address: '101 Townsend St, San Francisco, CA 94107, USA',
      url: 'https://www.cloudflare.com',
    },
  },
  locales: ['en', 'fr', 'es', 'de', 'pt', 'it'] as const,
  defaultLocale: 'en' as const,
};

export type SiteConfig = typeof siteConfig;
