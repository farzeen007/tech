import { NextResponse } from 'next/server';
import { servicedata } from '@/data/ServiceData';

export async function GET() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://unilawtech.com';

    // Generate XML URLs from local data
    const xmlUrls = servicedata
      .map((service) => {
        const lastmod = new Date().toISOString();
        return `
  <url>
    <loc>${baseUrl}/services/${service.id}</loc>
    <lastmod>${new Date(lastmod).toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`;
      })
      .join('');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${xmlUrls}
</urlset>`;

    return new NextResponse(xml, {
      headers: { 'Content-Type': 'application/xml' },
    });
  } catch (error) {
    console.error('Error generating services sitemap:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
