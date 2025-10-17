import { NextResponse } from 'next/server';
import { getBlogPosts } from '@/lib/blog';

interface Blog {
  urlkey: string;
  updatedAt?: string;
  created_at?: string;
}

export async function GET() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://unilawtech.com';

    const blogs = await getBlogPosts(); // Fetch all blogs
    if (!blogs?.length) throw new Error('No blogs found');

    const xmlUrls = blogs
      .map((blog: Blog) => {
        const slug = blog.urlkey; // ✅ use urlkey
        if (!slug) return ''; // skip invalid entries
        const lastmod = blog.updatedAt || blog.created_at || new Date().toISOString();

        return `
  <url>
    <loc>${baseUrl}/blogs/${slug}</loc>
    <lastmod>${new Date(lastmod).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`;
      })
      .filter(Boolean)
      .join('');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${xmlUrls}
</urlset>`;

    return new NextResponse(xml, { headers: { 'Content-Type': 'application/xml' } });
  } catch (error) {
    console.error('Error generating blogs sitemap:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
