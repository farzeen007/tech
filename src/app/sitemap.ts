import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://unilawtech.com';

  return [
    { url: `${baseUrl}/sitemap/pages.xml`, lastModified: new Date() },
    { url: `${baseUrl}/sitemap/services.xml`, lastModified: new Date() },
    { url: `${baseUrl}/sitemap/blogs.xml`, lastModified: new Date() },
  ];
}
