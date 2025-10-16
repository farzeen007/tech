'use client';

import Image from 'next/image';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import { BlogPost } from '@/types/types';
import { ArrowUpRightIcon } from './BlogPostCard';
import { getFeaturedBlog } from '@/lib/blog';

// Skeleton matches actual layout
function FeaturedSkeleton() {
  return (
    <section className="container my-16 lg:my-24">
      {/* <h2 className="mb-10 h-8 w-40 animate-pulse rounded bg-gray-200"></h2> */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-20">
        {/* Image Skeleton */}
        <div className="h-64 w-full animate-pulse rounded-md bg-gray-200 lg:h-[400px]" />

        {/* Text Skeleton */}
        <div className="flex flex-col justify-center gap-4 lg:max-w-xl">
          <div className="h-6 w-3/4 animate-pulse rounded bg-gray-300" />
          <div className="h-4 w-full animate-pulse rounded bg-gray-300" />
          <div className="h-4 w-full animate-pulse rounded bg-gray-300" />
          <div className="h-4 w-2/3 animate-pulse rounded bg-gray-300" />
          <div className="mt-4 h-6 w-32 animate-pulse rounded bg-gray-300" />
        </div>
      </div>
    </section>
  );
}

export default function FeaturedBlog() {
  const [featured, setFeatured] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const data = await getFeaturedBlog();
        setFeatured(data);
      } catch (err) {
        console.error('Error fetching featured blog:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  if (loading) return <FeaturedSkeleton />;

  if (!featured) {
    return (
      <div className="container my-16 flex flex-col items-center justify-center text-center">
        <div className="h-64 w-full max-w-3xl animate-pulse rounded-xl bg-gray-200" />
        <h4 className="mt-6 text-gray-500">No featured blog available at the moment.</h4>
      </div>
    );
  }

  return (
    <section className="container py-16 lg:pt-[100px] ">
      {/* <h2 className="mb-10 border-b border-b-gray-300 pb-4 text-gray-900">Featured</h2> */}
      <Link href={`/blogs/${featured.urlkey}`}>
        <div className="group grid grid-cols-1 gap-10 rounded-md lg:grid-cols-2 lg:gap-30">
          {/* Featured Image */}
          <div className="relative h-64 w-full cursor-pointer overflow-hidden rounded-md lg:h-[400px]">
            <Image
              src={
                featured.image
                  ? `${process.env.NEXT_PUBLIC_API_BASE_URL}${featured.image}`
                  : `https://dummyimage.com/1280x720/858585/ffffff&text=${encodeURIComponent(
                      featured.title || 'Featured',
                    )}`
              }
              alt={featured.title || 'Featured blog image'}
              fill
              className="z-0 object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 50vw"
              priority
            />
          </div>

          {/* Featured Details */}
          <div className="flex flex-col justify-center gap-6 lg:max-w-xl">
            <h5 className="cursor-pointer text-lg font-semibold text-gray-900 group-hover:underline">
              <Link href={`/post/${featured.urlkey}`}>{featured.title}</Link>
            </h5>
            <span
              className="line-clamp-7 text-gray-700"
              dangerouslySetInnerHTML={{ __html: featured.content ?? '' }}
            />
            <div className="mt-4 flex items-center font-medium text-gray-900 transition-colors duration-300 group-hover:text-black">
              Read post
              <ArrowUpRightIcon className="ml-1 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}
