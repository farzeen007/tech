'use client';

import { useState, useEffect, useRef } from 'react';
import { getBlogPosts } from '@/lib/blog';
import { BlogPost } from '@/types/types';
import BlogPostCard from './BlogPostCard';
import Button from '@/components/common/Button';

const C_BLOGS_PER_FETCH = 10; // Backend returns 10
const C_BLOGS_TO_SHOW = 6; // Show 6 per page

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

  // Track which blogs have fully loaded (image + data)
  const [loadedBlogs, setLoadedBlogs] = useState<Set<string>>(new Set());

  // Track seen urlkeys to prevent duplicates
  const seenKeysRef = useRef(new Set<string>());
  const hasFetchedInitial = useRef(false);

  // Initial fetch - only first page
  useEffect(() => {
    if (hasFetchedInitial.current) return;
    hasFetchedInitial.current = true;

    const fetchInitialBlogs = async () => {
      setError(null);

      try {
        console.log('🔵 Fetching initial page 0...');
        const data = await getBlogPosts(0);

        if (data?.length) {
          // Filter duplicates
          const uniqueBlogs = data.filter((post: BlogPost) => {
            if (seenKeysRef.current.has(post.urlkey)) {
              return false;
            }
            seenKeysRef.current.add(post.urlkey);
            return true;
          });

          console.log(`✅ Initial load: ${uniqueBlogs.length} unique blogs`);
          setAllBlogs(uniqueBlogs);
          setDisplayedBlogs(uniqueBlogs.slice(0, C_BLOGS_TO_SHOW));

          // Check if there might be more
          if (data.length < C_BLOGS_PER_FETCH) {
            setHasMore(false);
          }
        } else {
          setHasMore(false);
        }
      } catch (err) {
        console.error('❌ Error fetching initial blogs:', err);
        setError('Failed to load blogs. Please try again.');
      }
    };

    fetchInitialBlogs();
  }, []);

  // Load more handler
  const loadMore = async () => {
    // Check if we have enough cached blogs to show more
    const nextDisplayCount = displayedBlogs.length + C_BLOGS_TO_SHOW;

    if (nextDisplayCount <= allBlogs.length) {
      // We have cached blogs, just show them
      console.log(`📈 Showing cached blogs: ${nextDisplayCount} of ${allBlogs.length}`);
      setDisplayedBlogs(allBlogs.slice(0, nextDisplayCount));
      return;
    }

    // Need to fetch more from API
    if (!hasMore || isLoadingMore) return;

    setIsLoadingMore(true);
    setError(null);

    try {
      const nextPage = currentPage + 1;
      console.log(`🔵 Fetching page ${nextPage}...`);

      const newData = await getBlogPosts(nextPage);

      if (newData?.length) {
        // Filter duplicates
        const uniqueBlogs = newData.filter((post: BlogPost) => {
          if (seenKeysRef.current.has(post.urlkey)) {
            console.log(`⚠️ Duplicate filtered: ${post.urlkey}`);
            return false;
          }
          seenKeysRef.current.add(post.urlkey);
          return true;
        });

        const updatedBlogs = [...allBlogs, ...uniqueBlogs];
        setAllBlogs(updatedBlogs);
        setDisplayedBlogs(updatedBlogs.slice(0, nextDisplayCount));
        setCurrentPage(nextPage);

        console.log(
          `✅ Page ${nextPage}: Added ${uniqueBlogs.length} unique blogs (Total: ${updatedBlogs.length})`,
        );

        // Check if we've reached the end
        if (newData.length < C_BLOGS_PER_FETCH) {
          console.log('🏁 Reached end of blogs');
          setHasMore(false);
        }
      } else {
        console.log('🏁 No more data');
        setHasMore(false);
      }
    } catch (err) {
      console.error('❌ Error loading more blogs:', err);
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
      {/* Blog Grid */}
      <div className="container flex flex-col gap-16 py-16 lg:pt-[100px] lg:pb-[110px]">
        {/* Blog Posts Grid - Always show skeleton until each card is loaded */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-32">
          {displayedBlogs.map((post, index) => (
            <div key={`${post.urlkey}-${index}`} className="relative">
              {/* Show skeleton while blog is loading */}
              {!loadedBlogs.has(post.urlkey) && (
                <div className="absolute inset-0 z-10">
                  <BlogPostSkeleton />
                </div>
              )}

              {/* Blog card - hidden until loaded */}
              <div className={loadedBlogs.has(post.urlkey) ? 'opacity-100' : 'opacity-0'}>
                <BlogPostCard
                  post={post}
                  isFirst={index === 0}
                  onLoad={() => handleBlogLoaded(post.urlkey)}
                />
              </div>
            </div>
          ))}

          {/* Loading skeletons for Load More */}
          {isLoadingMore &&
            Array.from({ length: 3 }).map((_, i) => (
              <BlogPostSkeleton key={`load-skeleton-${i}`} />
            ))}
        </div>

        {/* Error Message */}
        {error && <div className="mt-4 text-center font-medium text-red-600">{error}</div>}

        {/* Load More Button */}
        {canLoadMore && !error && (
          <div className="mt-8 flex items-center justify-center lg:mt-20">
            <Button onClick={loadMore} size="lg" arrow={false}>
              {isLoadingMore ? (
                <span className="relative z-10">Loading...</span>
              ) : (
                <span className="relative z-10">Load More</span>
              )}
            </Button>
          </div>
        )}

        {/* No more blogs message */}
        {!canLoadMore && displayedBlogs.length > 0 && (
          <div className="mt-8 text-center text-gray-600">
            {/* You've reached the end of our blog posts */}
          </div>
        )}
      </div>
    </div>
  );
}
