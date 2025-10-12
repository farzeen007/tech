import PostContent from '@/components/sections/blogs/PostContent';
import { getBlogPost, getSimilarPosts } from '@/lib/blog';

// Interface for Next.js params structure
interface PostPageProps {
  params: {
    slug: string;
  };
}

// Data fetching is now done directly inside this async Server Component
export default async function PostPage({ params }: PostPageProps) {
  const { slug } = params;

  // 1. Fetch data on the server
  const postsData = await getBlogPost(slug);
  const similarPostsData = await getSimilarPosts(slug);

  // 2. Handle not found state on the server
  if (!postsData || postsData.length === 0) {
    // This is rendered immediately as static HTML
    return <p className="py-20 text-center text-2xl">Post not found</p>;
  }

  // 3. Pass the fetched data directly to the client component
  // We only pass the first post, as is typical for a single post page
  const post = postsData[0];

  return (
    <PostContent 
      post={post} 
      similarPosts={similarPostsData || []} 
    />
  );
}