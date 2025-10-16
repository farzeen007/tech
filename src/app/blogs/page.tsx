import React from 'react';
import { Metadata } from 'next';
import DynamicHero from '@/components/common/DynamicHero';
import BlogList from '@/components/sections/blogs/BlogList';
import FeaturedBlog from '@/components/sections/blogs/FeaturedBlog';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Blog | UNILAW Technologies',
  description:
    'Stay updated with the latest insights, trends, and news in technology and IT solutions. Explore expert articles, tips, and industry updates from UNILAW Technologies.',
  alternates: {
    canonical: 'https://unilawtech.com/blog',
  },
};

const BlogPage = async () => {
  return (
    <div className="flex flex-col items-center">
      <DynamicHero pathname="/blog" />
      <FeaturedBlog />
      <BlogList />
    </div>
  );
};

export default BlogPage;
