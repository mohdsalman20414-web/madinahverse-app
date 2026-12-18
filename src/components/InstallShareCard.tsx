import React, { useState } from 'react';
import { Check, CheckCircle2, Copy, Download, Share2, Smartphone } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { GeometricEmblem } from './GeometricEmblem';

export const InstallShareCard: React.FC = () => {
  const { isInstallable, isInstalled, install } = usePWAInstall();
  const [linkCopied, setLinkCopied] = useState(false);

  const shareUrl = typeof window !== 'undefined' ? window.location.origin : '/';
  const shareMessage =
    'Jannat Ka Safar — A calm, clean daily Islamic companion for Durood, Digital Tasbeeh, Prayer Times, Qibla, and Quran.';

  const copyAppLink = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        const input = document.createElement('input');
        input.value = shareUrl;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
      }
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleShareApp = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'Jannat Ka Safar',
          text: shareMessage,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall back to copying link
      }
    }
    await copyAppLink();
  };

  return (
    <section
      aria-labelledby="install-share-heading"
      className="rounded-2xl border border-line bg-card p-6 sm:p-8"
    >
      <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3.5">
          <GeometricEmblem className="h-11 w-11 shrink-0" />
          <div>
            <p className="text-xs font-semibold tracking-wide text-gold">
              Mobile Companion
            </p>
            <h2
              id="install-share-heading"
              className="mt-0.5 text-2xl font-bold tracking-tight text-ink"
            >
              Install App &amp; Share
            </h2>
          </div>
        </div>

        {isInstalled ? (
          <div className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-brand-ink/30 bg-inset px-4 py-2 text-xs font-semibold text-brand-ink whitespace-nowrap shrink-0">
            <CheckCircle2 className="h-4 w-4 text-gold" strokeWidth={2.2} />
            <span>Installed on Device</span>
          </div>
        ) : isInstallable ? (
          <button
            type="button"
            onClick={install}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-4 w-4 text-gold" strokeWidth={2} />
            <span>Install Jannat Ka Safar</span>
          </button>
        ) : null}
      </div>

      {/* Add to Home Screen Instructions */}
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-line bg-inset p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-brand-ink">
            <Smartphone className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>Android (Chrome or Edge)</span>
          </div>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-muted">
            <li>
              1. Open <strong className="font-semibold text-ink">Jannat Ka Safar</strong> in
              Chrome on your phone.
            </li>
            <li>
              2. Tap the browser menu (<strong className="font-semibold text-ink">⋮</strong>)
              in the top-right corner.
            </li>
            <li>
              3. Select{' '}
              <strong className="font-semibold text-ink">
                Add to Home screen
              </strong>{' '}
              or <strong className="font-semibold text-ink">Install app</strong>.
            </li>
          </ol>
        </div>

        <div className="rounded-xl border border-line bg-inset p-5">
          <div className="flex items-center gap-2 text-sm font-bold text-brand-ink">
            <Smartphone className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>iPhone &amp; iPad (Safari)</span>
          </div>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-muted">
            <li>
              1. Open this link in <strong className="font-semibold text-ink">Safari</strong>.
            </li>
            <li>
              2. Tap the <strong className="font-semibold text-ink">Share</strong> button at
              the bottom of the screen.
            </li>
            <li>
              3. Scroll down and tap{' '}
              <strong className="font-semibold text-ink">Add to Home Screen</strong>.
            </li>
          </ol>
        </div>
      </div>

      {/* Share with Family & Friends */}
      <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-sm font-bold text-ink">
            Share with Family &amp; Friends
          </h3>
          <p className="mt-0.5 text-xs text-muted">
            Send the link so loved ones can install and use it offline without any store download.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleShareApp}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep active:scale-[0.98] whitespace-nowrap cursor-pointer"
          >
            <Share2 className="h-4 w-4 text-gold" strokeWidth={2} />
            <span>Share App</span>
          </button>

          <button
            type="button"
            onClick={copyAppLink}
            className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              linkCopied
                ? 'border-brand bg-brand text-on-brand'
                : 'border-line bg-inset text-brand-ink hover:border-brand-ink'
            }`}
          >
            {linkCopied ? (
              <>
                <Check className="h-4 w-4 text-gold" strokeWidth={2.2} />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" strokeWidth={2} />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
