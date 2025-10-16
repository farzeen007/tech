import React, { memo } from 'react';
import { BlogPost } from '@/types/types';
import Link from 'next/link';

export const ArrowUpRightIcon = memo(({ className = '' }: { className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M7 17l9.2-9.2M17 17V7H7" />
  </svg>
));

ArrowUpRightIcon.displayName = 'ArrowUpRightIcon';

interface BlogPostCardProps {
  post: BlogPost;
  isFirst?: boolean;
  onLoad?: () => void;
}

const BlogPostCard = memo(({ post, isFirst = false, onLoad }: BlogPostCardProps) => {
  const imageSrc = post.image
    ? `${process.env.NEXT_PUBLIC_API_BASE_URL}${post.image}`
    : '/images/abstract-1.jpg';

  const handleImageLoad = () => {
    onLoad?.(); // Call parent's onLoad when image is ready
  };

  return (
    <article className="group w-full">
      <Link
        href={`/blogs/${post.urlkey}`}
        className="block"
        aria-label={`Read more about ${post.title}`}
        prefetch={false}
      >
        {/* Image container with aspect ratio */}
        <div
          className="relative mb-4 w-full overflow-hidden rounded-md bg-gray-100"
          style={{ aspectRatio: '16/9' }}
        >
          <img
            src={imageSrc}
            alt={post.title}
            loading={isFirst ? 'eager' : 'lazy'}
            decoding="async"
            width="640"
            height="360"
            onLoad={handleImageLoad}
            className="h-full w-full border border-gray-100 object-cover transition-transform duration-300 will-change-transform group-hover:scale-105"
          />
        </div>

        {/* Post Text Content */}
        <div className="px-1">
          <h5 className="my-2 break-words font-semibold text-gray-900 decoration-2 underline-offset-2 group-hover:underline">
            {post.title.slice(0,80)} ...
          </h5>

          <div className="mt-4 flex items-center text-gray-900 transition-colors duration-300 group-hover:text-black">
            Read post
            <ArrowUpRightIcon className="ml-1 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </article>
  );
});

BlogPostCard.displayName = 'BlogPostCard';

export default BlogPostCard;
