import { RobotSVG } from '@/app/not-found';
import Button from '@/components/common/Button';
import PostContent from '@/components/sections/blogs/PostContent';
import { getBlogPost, getSimilarPosts } from '@/lib/blog';
import { Metadata } from 'next';
import Link from 'next/link';

interface PostPageProps {
  params: { slug: string };
}

// --- Dynamic Metadata ---
export async function generateMetadata({
  params,
}: {
  params: Promise<PostPageProps['params']>;
}): Promise<Metadata> {
  const resolvedParams = await params; // ✅ await params
  const slug = resolvedParams.slug;

  if (!slug) return { title: 'Post not found' };

  const postsData = await getBlogPost(slug);
  if (!postsData?.length) return { title: 'Post not found' };

  const post = postsData[0];

  return {
    title: post.title,
    description: post.excerpt || post.summary || 'Read this amazing post!',
    keywords: post.tags?.join(', ') || undefined,
    openGraph: {
      title: post.title,
      description: post.excerpt || post.summary,
      url: `https://yourdomain.com/blog/${slug}`,
      type: 'article',
      images: post.image ? [{ url: post.image, width: 1200, height: 630 }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt || post.summary,
      images: post.image ? [post.image] : undefined,
    },
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

// --- Page Component ---
export default async function PostPage({ params }: { params: Promise<PostPageProps['params']> }) {
  const resolvedParams = await params; // ✅ await params
  const slug = resolvedParams.slug;

  const postsData = await getBlogPost(slug);
  const similarPostsData = await getSimilarPosts(slug);

  if (!slug || !postsData?.length)
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[radial-gradient(circle_at_25%_25%,_#0d3a5c,_#000334),radial-gradient(circle_at_75%_75%,_#000334,_#0d3a5c)] py-16 text-white">
        <div className="mb-10 w-full max-w-[120px]">
          <RobotSVG />
        </div>
        <div className="mx-auto flex max-w-2xl flex-col text-center">
          <h1 className="mb-4">Blog Not Found</h1>

          <span className="mb-10">
            Sorry, we couldn’t locate the service you’re looking for. Please check the URL or
            navigate back to our services menu to explore what we offer.
          </span>

          <Link href="/services">
            <Button arrow={false}>Return to Home</Button>
          </Link>
        </div>
      </div>
    );

  const post = postsData[0];

  return <PostContent post={post} similarPosts={similarPostsData || []} />;
}
