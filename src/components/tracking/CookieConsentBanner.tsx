'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { updateTrackingConsent } from '@/lib/tracking/events';
import { CONSENT_STORAGE_KEY } from '@/lib/tracking/snippets';

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === 'granted') {
        updateTrackingConsent(true);
        return;
      }
      if (saved === 'denied') {
        updateTrackingConsent(false);
        return;
      }
      setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (granted: boolean) => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, granted ? 'granted' : 'denied');
    } catch {
      // Ignore storage errors in restricted browsing contexts.
    }
    updateTrackingConsent(granted);
    setVisible(false);
  };

  if (!visible) {return null;}

  return (
    <aside
      aria-label="Cookie preferences"
      role="dialog"
      className="fixed right-4 bottom-4 left-4 z-[9998] mx-auto max-w-xl rounded-2xl border border-stroke-2 bg-white/95 p-5 shadow-2xl backdrop-blur-md dark:border-stroke-6 dark:bg-background-6/95 sm:right-6 sm:bottom-6 sm:left-auto">
      <div className="space-y-3">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-secondary dark:text-accent">Cookie &amp; Analytics Preferences</p>
          <p className="text-xs leading-relaxed text-secondary/75 dark:text-accent/75">
            We use analytics and advertising tags to measure campaign performance and improve your experience. See our{' '}
            <Link href="/privacy-policy" className="underline hover:text-primary-500">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => handleChoice(false)}
            className="cursor-pointer rounded-full border border-stroke-3 px-4 py-2 text-xs font-medium text-secondary transition-colors hover:bg-background-2 dark:border-stroke-7 dark:text-accent dark:hover:bg-background-7">
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice(true)}
            className="cursor-pointer rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:bg-accent dark:text-secondary">
            Accept All
          </button>
        </div>
      </div>
    </aside>
  );
}
