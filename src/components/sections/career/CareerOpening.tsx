'use client';

import { useMemo, useState, useRef, useCallback } from 'react';
import gsap from 'gsap';
// NOTE: Assuming JobListing type is available or will be imported/defined.
import { jobListings } from '@/data/JobListings';
import Button from '@/components/common/Button';
import Image from 'next/image';

// Define the type for the data structure being used
interface ExpandedJobMap {
  [key: number]: boolean;
}

// Define the JobListing interface for type safety if it's not exported from '@/data/JobListings'
// If it is already exported, this definition can be removed.
export interface JobListing {
  id: number;
  title: string;
  location: string;
  experience: string;
  description: string;
  responsibilities: string[];
  skills: string[];
  type: string;
  email: string;
}

export default function CareerOpening() {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedJob, setExpandedJob] = useState<ExpandedJobMap>({});

  // Ref for the content container for GSAP and height calculation
  const jobRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  // Cache to store the actual scrollHeight after the first expansion,
  // preventing repeated, expensive DOM measurements. Key for CLS/INP.
  const fullHeightCache = useRef<{ [key: number]: number }>({});

  // Memoized filtered jobs (Optimized for stable array reference)
  const filteredJobs = useMemo(() => {
    const lower = searchTerm.toLowerCase();
    return jobListings.filter(
      (job) =>
        job.title.toLowerCase().includes(lower) ||
        job.location.toLowerCase().includes(lower) ||
        job.experience.toLowerCase().includes(lower),
    );
  }, [searchTerm]);

  // Optimized GSAP Toggle expand/collapse
  const toggleExpand = useCallback((id: number) => {
    setExpandedJob((prev) => {
      const isExpanding = !prev[id];
      const el = jobRefs.current[id];

      if (el) {
        // Use requestAnimationFrame for safer DOM manipulation and INP improvement
        requestAnimationFrame(() => {
          let targetHeight: number;
          const FIXED_COLLAPSED_HEIGHT = 120; // Must match the initial height set via ref callback

          if (isExpanding) {
            // 1. If height is cached, use it
            if (fullHeightCache.current[id]) {
              targetHeight = fullHeightCache.current[id];
            } else {
              // 2. Temporarily set to 'auto' to measure scrollHeight
              el.style.height = 'auto';
              const actualHeight = el.scrollHeight;
              // 3. Cache the height and set target
              fullHeightCache.current[id] = actualHeight;
              targetHeight = actualHeight;
              // 4. Immediately revert height to the starting point (e.g., 120px)
              // to make the transition work correctly from the current height.
              // NOTE: Since we are triggering an animation right after, we can skip
              // the revert and let GSAP handle the transition from the current height.
            }

            // GSAP Animation: Transition to the calculated or cached full height
            gsap.to(el, {
              height: targetHeight,
              duration: 0.4,
              ease: 'power2.inOut',
              // Set height back to 'auto' after expanding to allow content reflow/resize.
              onComplete: () => {
                el.style.height = 'auto';
              },
            });
          } else {
            // Collapsing: Measure current full height before transition (if it's not 'auto')
            if (el.style.height === 'auto') {
              // Must explicitly set the current scrollHeight before collapsing to prevent a jump.
              el.style.height = `${el.scrollHeight}px`;
            }
            targetHeight = FIXED_COLLAPSED_HEIGHT;

            // GSAP Animation: Transition to the fixed collapsed height
            gsap.to(el, {
              height: targetHeight,
              duration: 0.4,
              ease: 'power2.inOut',
            });
          }
        });
      }

      return { ...prev, [id]: isExpanding };
    });
  }, []);

  return (
    <div className="py-16 lg:pt-[100px] lg:pb-[110px]">
      {/* Search - LCP/Accessibility Focus */}
      <div className="flex justify-center">
        <div className="container flex flex-col items-center justify-center gap-1">
          <h1 className="mb-6">Current Openings</h1>
          <div className="w-full p-3 lg:p-5">
            <input
              type="text"
              placeholder="Search job description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="text-md w-full rounded-md border border-gray-300 px-4 py-3 shadow-sm focus:border-gray-600 focus:ring-1 focus:ring-gray-600 focus:outline-none"
              aria-label="Search job openings"
            />
          </div>
        </div>
      </div>

      {/* Job Listings */}
      <div className="flex justify-center">
        <div className="container">
          <div className="flex flex-col items-center gap-5 p-3 lg:gap-10 lg:p-5">
            {filteredJobs.length === 0 && (
              <span className="light mt-10 text-gray-600">
                OOPS! - No job openings found matching your search criteria.
              </span>
            )}
            {filteredJobs.map((job) => {
              const isExpanded = !!expandedJob[job.id];

              return (
                <article
                  key={job.id}
                  className="group relative flex w-full flex-col gap-6 rounded-md border border-gray-300 !p-5 text-left shadow-sm lg:flex-row lg:gap-8 lg:!p-10"
                  role="region" // Accessibility role for the card
                  aria-labelledby={`job-title-${job.id}`}
                >
                  {/* Job Details */}
                  <div className="w-full lg:w-4/5">
                    <div className="mb-4">
                      <h6 className="mb-2 text-blue-600">{job.experience}</h6>
                      <h5 id={`job-title-${job.id}`}>{job.title}</h5>
                    </div>

                    {/* Animated Description Content */}
                    <div
                      ref={(el) => {
                        jobRefs.current[job.id] = el;
                        // CLS FIX: Set the collapsed height immediately on mount/render
                        // to ensure a stable layout (120px).
                        if (el && !isExpanded && el.style.height === '') {
                          el.style.height = '120px';
                        }
                      }}
                      className="relative overflow-hidden text-gray-600 transition-none duration-0"
                      // NOTE: Removed inline style 'style={{ height: isExpanded ? undefined : 120 }}'
                      // and replaced it with a ref callback for CLS stability.
                      id={`job-content-${job.id}`}
                    >
                      <div className="mb-4 lg:mb-10">
                        <span className="light">{job.description}</span>
                      </div>

                      <div className="mb-4 lg:mb-10">
                        <h4 className="light mb-1">Key Responsibilities:</h4>
                        <ol className="list-decimal pl-5">
                          {job.responsibilities.map((res, i) => (
                            <li className="light" key={i}>
                              {res}
                            </li>
                          ))}
                        </ol>
                      </div>

                      <div className="mb-4">
                        <h4 className="light mb-1">Skills & Qualifications:</h4>
                        <ol className="list-decimal pl-10 text-left">
                          {job.skills.map((skill, i) => (
                            <li className="light" key={i}>
                              {skill}
                            </li>
                          ))}
                        </ol>
                      </div>

                      {/* Fade overlay for collapsed state */}
                      <div
                        className={`pointer-events-none absolute bottom-0 left-0 h-16 w-full bg-gradient-to-t from-white to-transparent transition-opacity duration-400 ease-in-out ${
                          isExpanded ? 'opacity-0' : 'opacity-100'
                        }`}
                      />
                    </div>

                    {/* Footer */}
                    <div className="mt-5 flex flex-wrap gap-5 lg:gap-10 border-t border-gray-300 pt-4 text-sm font-medium text-gray-600">
                      <div className='flex flex-row gap-3'>
                          <Image
                            src={'/icons/remote.png'}
                            alt={'r'}
                            height={100}
                            width={100}
                            priority
                            className="object-cover h-5 w-5"
                          />
                        <span className='light'>{job.location}</span>
                      </div>
                      <div className='flex flex-row gap-3'>
                          <Image
                            src={'/icons/clock.png'}
                            alt={'r'}
                            height={100}
                            width={100}
                            priority
                            className="object-cover h-5 w-5"
                          />
                        <span className='light'>{job.type}</span>
                      </div>
                     
                    </div>
                  </div>

                  {/* Expand + Apply Buttons */}
                  <div className="flex w-full flex-row items-center justify-between gap-3 lg:w-1/5 lg:flex-col lg:items-end lg:gap-4">
                    <button
                      onClick={() => toggleExpand(job.id)}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-blue-600 font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                      aria-label={
                        isExpanded ? 'Collapse job description' : 'Expand job description'
                      }
                      role="button"
                      aria-expanded={isExpanded}
                      aria-controls={`job-content-${job.id}`}
                    >
                      {isExpanded ? '−' : '+'}
                    </button>

                    <Button href={`mailto:${job.email}`} size="md">
                      Apply Now
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
