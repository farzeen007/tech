'use client';

import { useState, useEffect, useRef, memo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const SERVICE_ITEMS = [
  {
    category: 'INDUSTRY AI SOLUTIONS',
    services: [
      {
        icon: '/icons/home/ai-nav.png',
        href: '/services/healthcare-ai-systems',
        label: 'Healthcare AI Systems',
        description: 'Agentic AI for smarter care workflows.',
      },
      {
        icon: '/icons/home/hospitality.png',
        href: '/services/hospitality-ai-systems',
        label: 'Hospitality AI Systems',
        description: 'Agentic AI for smarter guest experiences.',
      },
    ],
  },
  {
    category: 'Server Management',
    services: [
      {
        icon: '/icons/home/datacenter-nav.png',
        href: '/services/datacenter-management',
        label: 'Data Center Management',
        description: 'Optimized data center operations',
      },
      {
        icon: '/icons/home/cloud-nav.png',
        href: '/services/cloud-services',
        label: 'Cloud Services',
        description: 'Flexible cloud solutions',
      },
      {
        icon: '/icons/home/cloudmig-nav.png',
        href: '/services/cloud-migration-services',
        label: 'Cloud Migration Services',
        description: 'Seamless cloud migration',
      },
      {
        icon: '/icons/home/webhost-nav.png',
        href: '/services/webhosting-support',
        label: 'Webhosting Support',
        description: 'Reliable hosting support',
      },
      {
        icon: '/icons/home/hiringeng-nav.png',
        href: '/services/hire-an-engineer',
        label: 'Hire An Engineer',
        description: 'Skilled IT professionals',
      },
    ],
  },
  {
    category: 'Software Development',
    services: [
      // {
      //   icon: '/icons/home/ai-nav.png',
      //   href: '/services/ai-products-and-services',
      //   label: 'AI Product & Services',
      //   description: 'Intelligent automation solutions',
      // },
      {
        icon: '/icons/home/erp-nav.png',
        href: '/services/erp-solutions',
        label: 'ERP Solutions',
        description: 'Streamlined business processes',
      },
      {
        icon: '/icons/home/ecom-nav.png',
        href: '/services/e-commerce-development',
        label: 'E-Commerce Development',
        description: 'High-converting online stores',
      },
      {
        icon: '/icons/home/mobile-nav.png',
        href: '/services/mobile-app-development',
        label: 'Mobile App Development',
        description: 'Engaging mobile experiences',
      },
      {
        icon: '/icons/home/webdesign-nav.png',
        href: '/services/web-design-and-development',
        label: 'Web Design & Development',
        description: 'Modern responsive websites',
      },
    ],
  },
  {
    category: 'Extended Services',
    services: [
      {
        icon: '/icons/home/itstaff-nav.png',
        href: '/services/it-staff-augmentation',
        label: 'IT Staff Augmentation',
        description: 'Scale your team',
      },
      {
        icon: '/icons/home/support-nav.png',
        href: '/services/support-and-maintenance',
        label: 'Support & Maintenance',
        description: 'Continuous IT support',
      },
      {
        icon: '/icons/home/techconsul-nav.png',
        href: '/services/tech-consultancy',
        label: 'Tech Consultancy',
        description: 'Expert technology guidance',
      },
    ],
  },
];

const NAV_ITEMS = ['about', 'blogs', 'career'] as const;

// ----- Memoized MegaMenu -----
const MegaMenu = memo(
  ({
    onMouseEnter,
    onMouseLeave,
    onLinkClick,
  }: {
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onLinkClick: () => void;
  }) => {
    const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
      e.stopPropagation();
    };

    return (
      <div className="fixed top-[60px] left-1/2 z-50 flex w-full -translate-x-1/2 justify-center pt-4">
        <div
          className="grid max-h-[calc(100vh-120px)] max-w-[85vw] grid-cols-1 gap-10 overflow-y-auto rounded-md border border-gray-100 bg-white p-8 shadow-md sm:grid-cols-2 lg:grid-cols-4 lg:px-20 lg:pb-20"
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          onWheel={handleWheel}
        >
          {SERVICE_ITEMS.map((category) => (
            <div key={category.category} className="flex flex-col gap-6">
              <span className="font-semibold text-gray-600 uppercase">{category.category}</span>
              <div className="flex flex-col gap-4">
                {category.services.map((service) => (
                  <Link
                    key={service.href}
                    href={service.href}
                    className="flex items-start gap-3 rounded-xl p-2 transition-all duration-200 hover:bg-gray-50"
                    prefetch
                    onClick={onLinkClick}
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-blue-600">
                      <Image
                        src={service.icon}
                        alt={service.label}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-medium text-gray-900">{service.label}</span>
                      <p className="!text-[13px] text-gray-500">{service.description}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  },
);
MegaMenu.displayName = 'MegaMenu';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const scrollEffectPages = ['/'];
  const isScrollPage = scrollEffectPages.includes(pathname);
  // const isScrollPage = scrollEffectPages.includes(pathname) || pathname.startsWith('/services');
  const isTransparent = isScrollPage && !scrolled;

  const navRef = useRef<HTMLUListElement>(null);
  const [underlineStyle, setUnderlineStyle] = useState({ left: 0, width: 0 });

  // Sliding underline calculation
  useEffect(() => {
    if (!navRef.current) return;

    const activeLink = Array.from(navRef.current.children).find((li) => {
      const isServicesItem = li.textContent?.trim().startsWith('Services');

      // ✅ Handle "Services" pseudo-link
      if (isServicesItem && pathname.startsWith('/services')) {
        return true;
      }

      const a = li.querySelector('a');
      if (!a) return false;

      const href = a.getAttribute('href');
      if (!href) return false;

      // Exact match for home
      if (href === '/' && pathname === '/') {
        return true;
      }

      // For other pages, exact match only (not startsWith to avoid home matching everything)
      if (href !== '/' && pathname === href) {
        return true;
      }

      return false;
    }) as HTMLElement | undefined;

    if (activeLink) {
      const linkRect = activeLink.getBoundingClientRect();
      const navRect = navRef.current.getBoundingClientRect();
      setUnderlineStyle({
        left: linkRect.left - navRect.left,
        width: linkRect.width,
      });
    } else {
      // No active link — reset underline to zero width
      setUnderlineStyle({ left: 0, width: 0 });
    }
  }, [pathname, isTransparent]);

  // Scroll listener
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mobile scroll lock
  useEffect(() => {
    if (!mobileOpen) return;
    const scrollY = window.scrollY;
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      window.scrollTo(0, scrollY);
    };
  }, [mobileOpen]);

  const linkStyle = `transition-colors duration-300 ${isTransparent && !mobileOpen ? 'text-white' : 'text-black'}`;
  const logoSrc = isTransparent && !mobileOpen ? '/unilaw-logo.webp' : '/unilaw-blue-logo.png';
  const headerBg = isTransparent && !mobileOpen ? 'bg-transparent' : 'bg-white shadow-md';
  const contactTextColor = isTransparent ? 'text-white' : 'text-black';
  const contactBorderColor = isTransparent ? 'border-white' : 'border-black';
  const contactHover = isTransparent
    ? 'hover:bg-white hover:text-black'
    : 'hover:bg-blue-600 hover:text-white hover:border-blue-700';

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${headerBg}`}>
      <nav className="container flex h-[70px] items-center justify-between gap-20 px-4 md:px-0">
        {/* Logo */}
        <Link href="/" className={linkStyle}>
          <Image
            src={logoSrc}
            alt="Unilaw Technologies Logo"
            width={270}
            height={40}
            className="object-contain"
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <div className="relative hidden md:block">
          <ul ref={navRef} className="relative flex h-[105px] items-center gap-3">
            {/* Services */}
            <li
              className="group relative flex h-full items-center"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <span
                className={`${linkStyle} ${isTransparent ? 'hover:text-blue-300' : 'hover:text-blue-600'} group relative inline-flex cursor-pointer items-center gap-1 px-1 py-2 transition-colors duration-300 lg:px-3`}
              >
                Services
              </span>
              {megaOpen && (
                <MegaMenu
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                  onLinkClick={() => setMegaOpen(false)}
                />
              )}{' '}
            </li>

            {/* Home */}
            {/* <li className="group flex h-full items-center">
              <Link
                href="/"
                className={`flex h-full items-center px-1 py-2 lg:px-3 ${linkStyle} ${isTransparent ? 'hover:text-blue-300' : 'hover:text-blue-600'}`}
              >
                <span>Home</span>
              </Link>
            </li> */}

            {/* Other nav items */}
            {NAV_ITEMS.map((item) => (
              <li key={item} className="group flex h-full items-center">
                <Link
                  href={`/${item}`}
                  className={`flex h-full items-center px-1 py-2 lg:px-3 ${linkStyle} ${isTransparent ? 'hover:text-blue-300' : 'hover:text-blue-600'}`}
                >
                  <span>{item.charAt(0).toUpperCase() + item.slice(1)}</span>
                </Link>
              </li>
            ))}

            {/* Sliding underline */}
            <span
              className="absolute bottom-3.5 h-1.5 rounded-full transition-all duration-500 ease-in-out"
              style={{
                left: underlineStyle.left,
                width: underlineStyle.width,
                backgroundColor: isTransparent ? 'white' : '#155DFC',
                opacity: pathname === '/contact' ? 0 : 1,
              }}
            />

            {/* Contact */}
            <li className="group ms-3">
              <Link
                href="/contact"
                className={`flex items-center gap-2 rounded border px-4 py-2 transition-all duration-300 ${contactBorderColor} ${contactTextColor} ${contactHover}`}
              >
                <div className="relative h-5 w-5">
                  <Image
                    src={isTransparent ? '/icons/contact.png' : '/icons/contact-dark.png'}
                    alt="Contact"
                    height={20}
                    width={20}
                    className="transition-opacity duration-300 group-hover:opacity-0"
                  />
                  <Image
                    src={isTransparent ? '/icons/contact-dark.png' : '/icons/contact.png'}
                    alt="Contact hover"
                    height={20}
                    width={20}
                    className="absolute top-0 left-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />
                </div>
                <p className="transition-colors duration-300">Contact</p>
              </Link>
            </li>
          </ul>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="relative z-90 flex h-6 w-6 flex-col items-center justify-center space-y-1.5 md:hidden"
          aria-label="Toggle mobile menu"
        >
          <span
            className={`block h-0.5 w-full ${
              isTransparent ? 'bg-white' : 'bg-blue-950'
            } transition-transform ${mobileOpen ? 'translate-y-2 rotate-45' : ''}`}
          />
          <span
            className={`block h-0.5 w-full ${
              isTransparent ? 'bg-white' : 'bg-blue-950'
            } transition-opacity ${mobileOpen ? 'opacity-0' : 'opacity-100'}`}
          />
          <span
            className={`block h-0.5 w-full ${
              isTransparent ? 'bg-white' : 'bg-blue-950'
            } transition-transform ${mobileOpen ? '-translate-y-2 -rotate-45' : ''}`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 z-40 h-screen w-full transform bg-[radial-gradient(circle_at_25%_25%,_#0d3a5c,_#000334),radial-gradient(circle_at_75%_75%,_#000334,_#0d3a5c)] text-white transition-transform duration-500 ease-in-out md:hidden ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Scrollable Menu Container */}
        <div className="flex h-full flex-col justify-start overflow-y-auto">
          {/* Menu Items */}
          <div className="flex flex-col gap-4 px-6 pt-24 pb-10">
            {/* <Link href="/" onClick={closeMobileMenu} className="py-3">
              <h3 className="uppercase">Home</h3>
            </Link> */}

            {/* Services Dropdown */}
            <div>
              <button
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-3"
              >
                <h3 className="uppercase">Services</h3>
                <span
                  className={`transition-transform duration-300 ${
                    mobileServicesOpen ? 'rotate-180' : ''
                  }`}
                >
                  <h4>▾</h4>
                </span>
              </button>

              {/* Dropdown content */}
              <div
                className={`overflow-hidden transition-all duration-500 ease-in-out ${
                  mobileServicesOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="flex flex-col gap-2 py-3 pl-4">
                  {SERVICE_ITEMS.map((category) => (
                    <div key={category.category}>
                      <h4 className="mt-2 mb-1 text-gray-300">{category.category}</h4>
                      {category.services.map((service) => (
                        <Link
                          key={service.href}
                          href={service.href}
                          onClick={closeMobileMenu}
                          className="light block cursor-pointer py-2 pl-2 text-gray-400 transition-colors hover:text-white"
                        >
                          <h6> {service.label}</h6>
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {NAV_ITEMS.map((item) => (
              <Link key={item} href={`/${item}`} onClick={closeMobileMenu} className="py-3">
                <h3 className="uppercase">{item.charAt(0).toUpperCase() + item.slice(1)}</h3>
              </Link>
            ))}
          </div>

          {/* Contact CTA at bottom */}
          <div className="p-6 pb-10">
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="block w-full rounded border border-white py-3 text-center font-medium transition-all hover:bg-white hover:text-black"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
