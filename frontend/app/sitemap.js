export default function Sitemap() {
  const baseUrl = 'https://creeklend.com';

  const pages = [
    '',
    '/how-it-works',
    '/rates-fees',
    '/faq',
    '/apply',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/fair-lending',
    '/disclosures',
    '/personal-loans',
    '/debt-consolidation'
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: page === '' ? 1 : 0.8,
  }));
}
