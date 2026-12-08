import { MetadataRoute } from 'next';

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: ['/', '/api/reviews/'],
      disallow: ['/api/'],
    },
    sitemap: 'https://vaitheeswarankoilsivanadijothidam.com/sitemap.xml',
  };
}
