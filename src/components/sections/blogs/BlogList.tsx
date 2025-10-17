'use client';

import { useState, useEffect, useRef } from 'react';
import { getBlogPosts } from '@/lib/blog';
import { BlogPost } from '@/types/types';
import BlogPostCard from './BlogPostCard';
import Button from '@/components/common/Button';

const C_BLOGS_PER_FETCH = 10;
const C_BLOGS_TO_SHOW = 6;
const INITIAL_SKELETONS = 6;

function BlogPostSkeleton() {
  return (
    <div className="flex animate-pulse flex-col gap-4">
      <div className="h-48 w-full rounded-md bg-gray-200" />
      <div className="h-4 w-3/4 rounded bg-gray-200" />
      <div className="h-4 w-1/2 rounded bg-gray-200" />
    </div>
  );
}

export default function BlogList() {
  const [allBlogs, setAllBlogs] = useState<BlogPost[]>([]);
  const [displayedBlogs, setDisplayedBlogs] = useState<BlogPost[]>([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [loadedBlogs, setLoadedBlogs] = useState<Set<string>>(new Set());
  const seenKeysRef = useRef(new Set<string>());
  const hasFetchedInitial = useRef(false);

  // Initial fetch
  useEffect(() => {
    if (hasFetchedInitial.current) return;
    hasFetchedInitial.current = true;

    const fetchInitialBlogs = async () => {
      setError(null);
      try {
        const data = await getBlogPosts(0);

        if (data?.length) {
          const uniqueBlogs = data.filter((post: BlogPost) => {
            if (seenKeysRef.current.has(post.urlkey)) return false;
            seenKeysRef.current.add(post.urlkey);
            return true;
          });

          setAllBlogs(uniqueBlogs);
          setDisplayedBlogs(uniqueBlogs.slice(0, C_BLOGS_TO_SHOW));
          if (data.length < C_BLOGS_PER_FETCH) setHasMore(false);
        } else {
          setHasMore(false);
        }
      } catch (err) {
        setError('Failed to load blogs. Please try again.');
      }
    };

    fetchInitialBlogs();
  }, []);

  // Load more
  const loadMore = async () => {
    const nextDisplayCount = displayedBlogs.length + C_BLOGS_TO_SHOW;

    if (nextDisplayCount <= allBlogs.length) {
      setDisplayedBlogs(allBlogs.slice(0, nextDisplayCount));
      return;
    }

    if (!hasMore || isLoadingMore) return;

    setIsLoadingMore(true);
    setError(null);

    try {
      const nextPage = currentPage + 1;
      const newData = await getBlogPosts(nextPage);

      if (newData?.length) {
        const uniqueBlogs = newData.filter((post: BlogPost) => {
          if (seenKeysRef.current.has(post.urlkey)) return false;
          seenKeysRef.current.add(post.urlkey);
          return true;
        });

        const updatedBlogs = [...allBlogs, ...uniqueBlogs];
        setAllBlogs(updatedBlogs);
        setDisplayedBlogs(updatedBlogs.slice(0, nextDisplayCount));
        setCurrentPage(nextPage);

        if (newData.length < C_BLOGS_PER_FETCH) setHasMore(false);
      } else {
        setHasMore(false);
      }
    } catch (err) {
      setError('Failed to load more blogs. Please try again.');
    } finally {
      setIsLoadingMore(false);
    }
  };

  const handleBlogLoaded = (urlkey: string) => {
    setLoadedBlogs((prev) => new Set([...prev, urlkey]));
  };

  const canLoadMore = hasMore || displayedBlogs.length < allBlogs.length;

  return (
    <div className="flex flex-col items-center">
      <div className="container flex flex-col md:gap-16 py-16 gap-5 lg:pb-[110px]">
        {/* <h2 className=" text-gray-900 border-b border-b-gray-300 pb-4">Recent blog posts</h2> */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-32">
          {/* Show either per-card skeletons or initial/fetch skeletons */}
          {displayedBlogs.length === 0
            ? Array.from({ length: INITIAL_SKELETONS }).map((_, i) => (
                <BlogPostSkeleton key={`initial-skeleton-${i}`} />
              ))
            : displayedBlogs.map((post, index) => (
                <div key={`${post.urlkey}-${index}`} className="relative">
                  {/* Skeleton per blog while image/data not loaded */}
                  {!loadedBlogs.has(post.urlkey) && (
                    <div className="absolute inset-0 z-10">
                      <BlogPostSkeleton />
                    </div>
                  )}
                  <div
                    className={`transition-opacity duration-500 ${
                      loadedBlogs.has(post.urlkey) ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <BlogPostCard
                      post={post}
                      isFirst={index === 0}
                      onLoad={() => handleBlogLoaded(post.urlkey)}
                    />
                  </div>
                </div>
              ))}

          {/* Skeletons during Load More */}
          {isLoadingMore &&
            Array.from({ length: C_BLOGS_TO_SHOW }).map((_, i) => (
              <BlogPostSkeleton key={`load-skeleton-${i}`} />
            ))}
        </div>

        {error && <div className="mt-4 text-center font-medium text-red-600">{error}</div>}

        {canLoadMore && !error && (
          <div className="mt-8 flex items-center justify-center lg:mt-20">
            <Button onClick={loadMore} size="lg" arrow={false}>
              {isLoadingMore ? <span>Loading...</span> : <span>Load More</span>}
            </Button>
          </div>
        )}

        {!canLoadMore && displayedBlogs.length > 0 && (
          <div className="mt-8 text-center text-gray-700">
            You&apos;ve reached the end of our blog posts
          </div>
        )}
      </div>
    </div>
  );
}
