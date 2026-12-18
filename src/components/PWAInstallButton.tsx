import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-brand bg-brand px-4 py-2 text-xs font-semibold tracking-tight text-on-brand transition-colors duration-150 hover:bg-brand-deep active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setShowIOSGuide((prev) => !prev)}
          aria-expanded={showIOSGuide}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-gold bg-card px-3.5 py-2 text-xs font-semibold tracking-tight text-brand-ink transition-colors duration-150 hover:bg-inset active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-ink whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Share className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
          <span>Add to Home</span>
        </button>

        {showIOSGuide && (
          <div
            role="region"
            aria-label="Install instructions for iOS Safari"
            className="absolute right-0 top-13 z-40 w-72 rounded-2xl border border-line bg-card p-4 shadow-md"
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-sm font-semibold text-brand-ink">Install on iPhone / iPad</h3>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close instructions"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-muted hover:bg-inset hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>
            <ol className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-muted">
              <li>
                1. Tap the <strong className="font-semibold text-ink">Share</strong> icon in Safari&apos;s toolbar.
              </li>
              <li>
                2. Scroll down and select <strong className="font-semibold text-ink">Add to Home Screen</strong>.
              </li>
            </ol>
          </div>
        )}
      </div>
    );
  }

  return null;
};
