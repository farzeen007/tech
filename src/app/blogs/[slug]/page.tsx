import PostContent from '@/components/sections/blogs/PostContent';
import { getBlogPost, getSimilarPosts } from '@/lib/blog';

interface PostPageProps {
  params: {
    slug: string;
  };
}

export default async function PostPage({ params }: PostPageProps) {
  // Destructure slug directly
  const slug = params?.slug;

  // Validate slug
  if (!slug) {
    return <p className="py-20 text-center text-2xl">Post not found</p>;
  }

  // Fetch data
  const postsData = await getBlogPost(slug);
  const similarPostsData = await getSimilarPosts(slug);

  if (!postsData || postsData.length === 0) {
    return <p className="py-20 text-center text-2xl">Post not found</p>;
  }

  const post = postsData[0];

  return <PostContent post={post} similarPosts={similarPostsData || []} />;
}
