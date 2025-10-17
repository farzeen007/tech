'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState, useRef, useCallback } from 'react';

type Service = { href: string; label: string };
type ServiceCategory = { category: string; services: Service[] };

const serviceItems: ServiceCategory[] = [
  {
    category: 'Server',
    services: [
      { href: '/services/datacenter-management', label: 'Data Center' },
      { href: '/services/cloud-services', label: 'Cloud Services' },
      { href: '/services/cloud-migration-services', label: 'Cloud Migration' },
      { href: '/services/webhosting-support', label: 'Webhosting ' },
      { href: '/services/hire-an-engineer', label: 'Hire An Engineer' },
    ],
  },
  {
    category: 'Software',
    services: [
      { href: '/services/ai-products-and-services', label: 'AI' },
      { href: '/services/erp-solutions', label: 'ERP' },
      { href: '/services/e-commerce-development', label: 'E-Commerce ' },
      { href: '/services/web-design-and-development', label: 'Web Development' },
      { href: '/services/mobile-app-development', label: 'Mobile App' },
    ],
  },
  {
    category: 'Other Services',
    services: [
      { href: '/services/it-staff-augmentation', label: 'IT Staff Augmentation' },
      { href: '/services/support-and-maintenance', label: 'Support & Maintenance' },
      { href: '/services/tech-consultancy', label: 'Tech Consultancy' },
    ],
  },
];

const companyLinks = [
  { href: '/about', label: 'About' },
  { href: '/career', label: 'Careers' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
];

const socialIcons = [
  {
    href: 'https://www.facebook.com/people/Unilaw-Technologies/61563823026050/',
    alt: 'Facebook',
    src: '/icons/facebook.png',
  },
  { href: 'https://www.instagram.com/unilawtech/', alt: 'Instagram', src: '/icons/instagram.png' },
  {
    href: 'https://www.linkedin.com/company/unilaw-technologies',
    alt: 'LinkedIn',
    src: '/icons/linkedin.png',
  },
  { href: 'https://x.com/unilawtech', alt: 'Twitter', src: '/icons/twitter.png' },
];

type HighlightState = {
  top: number;
  height: number;
  parentIndex: number;
} | null;

export default function Footer() {
  const [highlight, setHighlight] = useState<HighlightState>(null);
  const liRefs = useRef<Record<string, HTMLLIElement | null>>({});

  const handleMouseEnter = useCallback((parentIndex: number, index: number) => {
    const key = `${parentIndex}-${index}`;
    const el = liRefs.current[key];
    if (el) {
      setHighlight({
        top: el.offsetTop,
        height: el.offsetHeight,
        parentIndex,
      });
    }
  }, []);

  const handleMouseLeave = useCallback(() => setHighlight(null), []);

  const renderLinkColumn = useCallback(
    (title: string, links: { href: string; label: string }[], parentIndex: number) => {
      const isHighlightActive = highlight?.parentIndex === parentIndex;

      return (
        <div className="relative" key={title}>
          <div className="absolute bottom-0 left-0 h-full w-px bg-[neutral-700] opacity-60" />

          <p className="mb-6 pl-4 font-medium tracking-[1px] text-neutral-500 uppercase">{title}</p>

          <ul className="relative flex flex-col gap-1" onMouseLeave={handleMouseLeave}>
            {links.map((link, index) => {
              const key = `${parentIndex}-${index}`;
              const isDimmed =
                isHighlightActive && highlight && highlight.top !== liRefs.current[key]?.offsetTop;

              return (
                <li
                  key={key}
                  className="relative pl-4"
                  ref={(el) => {
                    liRefs.current[key] = el;
                  }}
                >
                  <Link
                    href={link.href}
                    className={`block py-1 tracking-[0.01em] transition-opacity duration-300 ${
                      isDimmed ? 'opacity-40' : 'opacity-100'
                    }`}
                    onMouseEnter={() => handleMouseEnter(parentIndex, index)}
                  >
                    <h6>{link.label}</h6>
                  </Link>
                </li>
              );
            })}

            <div
              className="absolute left-0 w-px bg-gray-600 transition-all duration-300 ease-in-out"
              style={{
                top: `${isHighlightActive ? highlight!.top : 0}px`,
                height: `${isHighlightActive ? highlight!.height : 0}px`,
                opacity: isHighlightActive ? 1 : 0,
              }}
            />
          </ul>
        </div>
      );
    },
    [highlight, handleMouseEnter, handleMouseLeave],
  );

  return (
    <footer className="w-full bg-[#05121D] pt-20 pb-5 text-neutral-300">
      <div className="container">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 md:gap-x-16 md:gap-y-20 lg:gap-y-28 lg:md:grid-cols-4">
          {serviceItems.map((cat, idx) => renderLinkColumn(cat.category, cat.services, idx))}
          {renderLinkColumn('Company', companyLinks, serviceItems.length)}

          <div className="col-span-2 mt-8 flex flex-col md:col-span-3 md:mt-0 md:flex-row md:items-end lg:col-span-2">
            <div className="flex h-full flex-col justify-end">
              <Image
                src="/unilaw-logo.webp"
                alt="Unilaw Technologies Logo"
                width={320}
                height={40}
                priority
                decoding="async"
              />
              <p className="mt-4 max-w-md text-neutral-400">
                We are committed to providing the best services to our clients. Learn more about our
                mission and values.
              </p>
              <p className="mt-2 !text-[10px] tracking-[1px] text-neutral-500 md:mt-10">
                UNILAW TECH © 2025 All rights reserved
              </p>
            </div>
          </div>

          <div className="col-span-2 flex w-full flex-col gap-5">
            <div className="grid w-full grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
              <div className="flex flex-col items-start space-y-4 lg:pl-4">
                <div className="text-neutral-400">
                  <span className="text-neutral-300">USA</span>
                  <p className="mt-2">
                    506 Delavan Ave,
                    <br /> Newark,
                    <br /> NJ 07107, USA
                  </p>
                  <p>Email: info@unilawtech.com</p>
                </div>
              </div>

              <div className="flex flex-col items-start space-y-4 lg:pl-4">
                <div className="text-neutral-400">
                  <span className="text-neutral-300">INDIA</span>
                  <p className="mt-2">
                    5th Floor, 5A-1,
                    <br /> Carnival Infopark Phase 2, Infopark,
                    <br /> Kochi, Kerala, 682042, India
                  </p>
                  <p>Email: info@unilawtech.com</p>
                </div>
                <div className="mt-4 flex w-full justify-start space-x-4 text-neutral-300">
                  {socialIcons.map((icon, idx) => (
                    <Link
                      key={idx}
                      href={icon.href}
                      target="blank"
                      aria-label={icon.alt}
                      className="h-6 w-6 opacity-80 transition-colors hover:opacity-50"
                    >
                      <Image src={icon.src} alt={icon.alt} width={100} height={100} />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
