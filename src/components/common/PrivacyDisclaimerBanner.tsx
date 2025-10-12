'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';

const POPUP_STORAGE_KEY = 'privacyDisclaimerAccepted';
const POPUP_EXPIRY_DAYS = 10; // in days

const PrivacyDisclaimerBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [animate, setAnimate] = useState(false); // controls slide
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydration safe rendering
  useEffect(() => {
    setHydrated(true);
  }, []);

  // Check localStorage once on mount
  useEffect(() => {
    if (!hydrated) return;

    const checkAccepted = async () => {
      try {
        const saved = localStorage.getItem(POPUP_STORAGE_KEY);
        if (saved) {
          const data = JSON.parse(saved) as { accepted: boolean; timestamp: number };
          const now = Date.now();
          const expiry = POPUP_EXPIRY_DAYS * 24 * 60 * 60 * 1000;
          if (data.accepted && now - data.timestamp < expiry) return;
        }
      } catch {}
      setVisible(true);
      // trigger animation
      requestAnimationFrame(() => setAnimate(true));
    };

    checkAccepted();
  }, [hydrated]);

  const handleAccept = useCallback(() => {
    if (!privacyAccepted) return;

    localStorage.setItem(
      POPUP_STORAGE_KEY,
      JSON.stringify({ accepted: true, timestamp: Date.now() }),
    );
    setAnimate(false); // slide down
    setTimeout(() => setVisible(false), 500);
  }, [privacyAccepted]);

  const handleClose = useCallback(() => {
    setAnimate(false);
    setTimeout(() => setVisible(false), 500);
  }, []);

  if (!hydrated || !visible) return null;

  return (
    <div
      className={`pointer-events-none fixed bottom-2 left-0 z-50 flex w-full justify-center px-4 transition-transform duration-500 ease-in-out lg:justify-start`}
      style={{ transform: animate ? 'translateY(0)' : 'translateY(120%)' }}
    >
      <div className="pointer-events-auto w-full border border-gray-700 bg-[#05121D] opacity-90 md:w-[350px] lg:w-[550px]">
        <div className="mx-auto flex flex-col items-center justify-between gap-5 space-y-2 px-4 py-4 sm:space-y-0 sm:px-6 lg:px-8">
          <div className="flex justify-start space-x-2 text-gray-100">
            <label className="flex max-w-4xl cursor-pointer items-center space-x-5">
              <input
                type="checkbox"
                className="h-4 w-4 border-0 accent-blue-600"
                checked={privacyAccepted}
                onChange={(e) => setPrivacyAccepted(e.target.checked)}
              />
              <p className="light text-sm sm:text-base">
                I agree to the{' '}
                <Link
                  href="/privacy-policy"
                  className="text-blue-400 underline hover:text-purple-400"
                >
                  T&C and Privacy Policy
                </Link>{' '}
                outlines the privacy and data protection principles followed by UNILAW Global
                Private LTD and its affiliates regarding the collection, use, sharing, and
                processing of personal information obtained through the use of this website.
              </p>
            </label>
          </div>

          <div className="flex space-x-2">
            <button
              onClick={handleAccept}
              disabled={!privacyAccepted}
              className={`light px-6 py-1 text-white transition-colors duration-500 ${
                privacyAccepted
                  ? 'cursor-pointer bg-blue-700  hover:bg-blue-800'
                  : 'cursor-not-allowed border border-gray-700'
              }`}
            >
              <span>Accept</span>
            </button>

            <button
              onClick={handleClose}
              className="light cursor-pointer border border-gray-700 px-6 py-1 text-gray-500 transition-colors duration-300 hover:bg-gray-700 hover:text-gray-100"
            >
              <span>Ignore</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyDisclaimerBanner;
