import type { MetadataRoute } from 'next';

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://vaitheeswarankoilsivanadijothidam.com';
  const paths = [
    "/",
    "/12-kandams/",
    "/about/",
    "/blog/",
    "/contact/",
    "/gallery/",
    "/online-reading/",
    "/privacy-policy/",
    "/services/",
    "/terms-and-conditions/",
    "/vaitheeswaran-koil-siva-nadi-jothidam/",
  ];
  return paths.map(path => ({ url: baseUrl + path }));
}
