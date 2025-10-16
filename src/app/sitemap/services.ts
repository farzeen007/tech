import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://unilawtech.com';

  // Fetch dynamic services
  const res = await fetch(`${baseUrl}/api/services`, { cache: 'no-store' });
  const services = await res.json();

  const xmlUrls = services
    .map(
      (service: any) => `
  <url>
    <loc>${baseUrl}/services/${service.slug}</loc>
    <lastmod>${new Date(service.updatedAt || service.createdAt).toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`,
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${xmlUrls}
</urlset>`;

  return new NextResponse(xml, { headers: { 'Content-Type': 'application/xml' } });
}
