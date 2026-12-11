/* Site-wide facts. Edit here; every page, meta tag and structured-data block reads this. */
export const site = {
  name: 'Trellis',
  tagline: 'Scale newer heights',
  title: 'Trellis: design of experiments for faster bioprocess scale-up',
  description:
    'Trellis recommends the design of experiments, builds protocols and ingests your data to find the shortest path to a robust bioprocess, with fewer runs.',
  locale: 'en',
  // Google Tag Manager container. Set PUBLIC_GTM_ID to another ID, or to an empty value to turn GTM off.
  gtmId: process.env.PUBLIC_GTM_ID ?? 'GTM-MZK9MD25',
  themeColor: '#F7F4EC',
  // Only a build with SITE_INDEXABLE=true may be indexed. Dev and preview builds are always noindex.
  indexable: process.env.SITE_INDEXABLE === 'true',
  // The company behind the product. Linked from the header and footer, and named as publisher in the structured data.
  parent: { name: 'Lemnisca', url: 'https://www.lemnisca.bio', label: 'by Lemnisca', footerLabel: 'A Lemnisca product' },
  // Privacy policy facts. contactEmail is optional: while empty, the policy points people to the demo form instead.
  privacy: {
    path: '/privacy-policy',
    updated: '11 December 2026',
    controller: 'Lemnisca',
    contactEmail: process.env.PUBLIC_PRIVACY_EMAIL ?? '',
  },
  nav: [
    { label: 'What is Trellis', href: '#what' },
    { label: 'Why Trellis', href: '#why' },
    { label: 'Case study', href: '#case' },
  ],
  cta: { label: 'Book a demo →', href: '#demo' },
};
