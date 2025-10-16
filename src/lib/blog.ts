export const getBlogPosts = async (page = 0) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/blogs?page=${page}`, {
    cache: 'no-cache',
  });
  if (!response.ok) {
    console.log('Error fetching blog posts');
    return null;
  }
  const responseData = await response.json();
  return responseData;
};

export const getBlogPost = async (id: string) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/blog/${id}`, {
    cache: 'no-cache',
  });
  if (!response.ok) {
    console.log('Error fetching blog posts');
    return null;
  }
  const responseData = await response.json();

  return responseData;
};
export const getFeaturedBlog = async () => {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/featured`, {
      cache: 'no-cache', // ensure fresh data
      next: { revalidate: 0 }, // if you're using Next.js App Router
    });

    const responseData = await response.json();

    console.log('✅ Raw Featured Response:', responseData);

    let featured =
      Array.isArray(responseData) && responseData.length > 0
        ? responseData[0]
        : responseData?.data?.[0] || responseData?.data || responseData;

    return featured;
  } catch (error) {
    console.error('Exception fetching featured blog:', error);
    return null;
  }
};

export const getSimilarPosts = async (id: string) => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/blog/relative/${id}`, {
    cache: 'no-cache',
  });
  if (!response.ok) {
    console.log('Error fetching featured blog');
    return null;
  }
  const responseData = await response.json();
  return responseData;
};
