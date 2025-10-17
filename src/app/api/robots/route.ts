// src/app/api/robots/route.ts
import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://unilawtech.com';

  // List all sitemaps dynamically (update if you add more)
  const sitemapUrls = [
    `${baseUrl}/sitemap/pages.xml`,
    `${baseUrl}/sitemap/blogs.xml`,
  ];

  const robots = `
# Allow all bots to read everything, but block sensitive paths
User-agent: *
Disallow: /admin/
Disallow: /api/

# Sitemap locations
Sitemap: ${sitemapUrls.join('\nSitemap: ')}
  `.trim();

  return new NextResponse(robots, {
    headers: { 'Content-Type': 'text/plain' },
  });
}
