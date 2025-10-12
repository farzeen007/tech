import React from 'react';
import { Metadata } from 'next';

import DynamicHero from '@/components/common/DynamicHero';
import BlogList from '@/components/sections/blogs/BlogList';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog | UNILAW Technologies',
  description:
    'Stay updated with the latest insights, trends, and news in technology and IT solutions. Explore expert articles, tips, and industry updates from UNILAW Technologies.',
  alternates: {
    canonical: 'https://unilawtech.com/blog',
  },
};

// 2. Make the component async and handle data fetching on the server
const BlogPage = async () => {
  return (
    <div className="flex flex-col items-center">
      <DynamicHero pathname="/blog" />
      <BlogList />
    </div>
  );
};

export default BlogPage;
