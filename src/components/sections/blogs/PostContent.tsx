'use client';

import React from 'react';
// We only need moment if post.created_at is used and published_date is missing
import moment from 'moment';
import Link from 'next/link';
import Image from 'next/image';

// --- Interfaces (Moved from original file for clarity) ---

interface Author {
  name?: string;
}

interface BlogPost {
  urlkey: string;
  title: string;
  image?: string;
  isFeatured?: boolean;
  author?: Author;
  published_date?: string;
  created_at?: string;
  content?: string;
}

interface SimilarPost {
  url_key: string;
  title: string;
  image?: string;
}

interface PostContentProps {
  post: BlogPost;
  similarPosts: SimilarPost[];
}

// --- Component ---

// Note: Removed params and slug from props as data is passed directly.
const PostContent: React.FC<PostContentProps> = ({ post, similarPosts }) => {
  // Data is guaranteed to exist by the parent Server Component.
  
  const imageUrl = post.image
    ? `${process.env.NEXT_PUBLIC_API_BASE_URL}${post.image}`
    : '/images/abstract-1.jpg';

  // Pre-calculate date string
  const dateString = post?.published_date
    ? `On ${post.published_date}`
    : post?.created_at
      ? `On ${moment(post?.created_at).format('ddd, MMM DD, YYYY')}`
      : 'Date Unknown';

  return (
    <>
      {/* Hero Banner - Optimized for LCP */}
      <div key={post.urlkey}>
        <div className="relative h-[50vh] w-full">
          <div
            className="relative h-full w-full overflow-hidden bg-gray-100"
            style={{ aspectRatio: '16/9' }}
          >
            <Image
              src={imageUrl}
              alt={post.title}
              // LCP Optimization: priority={true} remains for the main image
              priority={true} 
              fill
              className="mt-[75px] mb-4 h-full w-full object-cover"
              style={{ objectFit: 'cover' }}
              sizes="(max-width: 768px) 100vw, 100vw"
            />
            <div className="absolute top-0 z-20 h-full w-full bg-gradient-to-t from-slate-900/80 to-slate-900/5"></div>
            <div className="absolute top-0 z-30 flex h-full w-full items-end justify-center">
              <div className="container grid grid-cols-4 pb-10">
                <h2 className="col-span-2 text-gray-100">{post.title}</h2>
                <div className="col-span-1"></div>
                <div className="col-span-1 flex items-end justify-end gap-3">
                  <div className="flex h-10 w-10 min-w-10 items-center justify-center rounded-full bg-[#062968] text-xl font-semibold text-white">
                    {post?.author?.name ? post.author.name[0] : 'U'}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-100">
                      {post?.author?.name || 'UNILAW'}
                    </span>
                    <p className="font-light text-gray-100">{dateString}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container grid grid-cols-1 lg:grid-cols-3">
          <div className="col-span-2 container">
            <main className="px-4 py-8">
              <span
                dangerouslySetInnerHTML={{ __html: post?.content || '' }}
                className="blog-contents"
              />
            </main>
          </div>

          {/* Related Posts */}
          <aside className="col-span-1 ml-0 flex w-full flex-col pt-12 pb-12 lg:ml-4 lg:pt-32 lg:pb-0">
            <h2 className="pb-6 text-2xl font-semibold">Related Posts</h2>
            <div className="flex flex-col gap-2">
              {similarPosts.length > 0 ? (
                similarPosts.map((item: SimilarPost) => (
                  <Link
                    href={`/blogs/${item?.url_key}`}
                    className="flex flex-row items-center gap-4 border-b py-4"
                    key={item.url_key}
                  >
                    <div
                      className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-md bg-gray-200"
                      style={{ aspectRatio: '1/1' }}
                    >
                      <Image
                        src={
                          item.image
                            ? `${process.env.NEXT_PUBLIC_API_BASE_URL}${item.image}`
                            : 'https://dummyimage.com/100x100/858585/ffffff&text=No+Image'
                        }
                        alt={item.title}
                        // lazy loading is appropriate for off-screen images
                        loading="lazy"
                        fill
                        className="h-full w-full rounded-md object-cover"
                        style={{ objectFit: 'cover' }}
                        sizes="64px"
                      />
                    </div>
                    <p className="w-3/5 font-semibold text-gray-900">{item.title}</p>
                  </Link>
                ))
              ) : (
                <div className="flex items-center justify-center py-4">
                  <h2 className="text-xl font-semibold">No similar post found</h2>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </>
  );
};

export default PostContent;