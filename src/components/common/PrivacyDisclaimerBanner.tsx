'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

const POPUP_STORAGE_KEY = 'privacyDisclaimerAccepted';
const POPUP_EXPIRY_DAYS = 30;

const PrivacyDisclaimerBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;

    try {
      const saved = localStorage.getItem(POPUP_STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved) as { accepted: boolean; timestamp: number };
        const expiry = POPUP_EXPIRY_DAYS * 24 * 60 * 60 * 1000;

        if (data.accepted && Date.now() - data.timestamp < expiry) return;
      }
    } catch {
      // fail open
    }

    setVisible(true);
    requestAnimationFrame(() => setAnimate(true));
  }, [hydrated]);

  const handleAccept = useCallback(() => {
    localStorage.setItem(
      POPUP_STORAGE_KEY,
      JSON.stringify({ accepted: true, timestamp: Date.now() }),
    );

    setAnimate(false);
    setTimeout(() => setVisible(false), 500);
  }, []);

  const handleClose = useCallback(() => {
    setAnimate(false);
    setTimeout(() => setVisible(false), 500);
  }, []);

  if (!hydrated || !visible) return null;

  return (
    <div
      className="pointer-events-none fixed bottom-2 right-0 z-50 flex w-full justify-center px-4 transition-transform duration-500 ease-in-out lg:justify-start"
      style={{ transform: animate ? 'translateY(0)' : 'translateY(120%)' }}
    >
      <div className="pointer-events-auto w-full border border-gray-700 bg-[#05121D] opacity-95 md:w-[350px] lg:w-[550px]">
        <div className="flex flex-col gap-5 px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-sm text-gray-100 sm:text-base">
            I agree to the {' '}
            <Link
              href="/privacy-policy"
              className="text-blue-400 underline hover:text-purple-400"
            >
              T&C and Privacy Policy {' '}
            </Link>
            outlines the privacy and data protection principles followed by UNILAW Global Private LTD and its affiliates regarding the collection, use, sharing, and processing of personal information obtained through the use of this website.
          </p>

          <div className="flex items-center justify-center space-x-2">
            <button
              onClick={handleAccept}
              className="bg-blue-700 px-6 py-1 text-white transition-colors duration-300 hover:bg-blue-800 cursor-pointer"
            >
              Accept
            </button>

            <button
              onClick={handleClose}
              className="border border-gray-700 px-6 py-1 text-gray-300 transition-colors duration-300 hover:bg-gray-700 hover:text-white cursor-pointer"
            >
              Ignore
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyDisclaimerBanner;
