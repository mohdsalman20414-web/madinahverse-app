import React from 'react';
import { LogOut, Volume2, X } from 'lucide-react';
import type { GreetingPlaybackKind } from '../hooks/useGreetingFarewellAudio';
import { GeometricEmblem } from './GeometricEmblem';

interface GreetingAudioBannerProps {
  enabled: boolean;
  playingKind: GreetingPlaybackKind;
  autoplayBlocked: boolean;
  audioUnavailable: boolean;
  statusMessage: string | null;
  bannerDismissed: boolean;
  exitScreenVisible: boolean;
  onPlaySalam: () => void;
  onPlayKhudaHafiz: () => void;
  onTriggerExit: () => void;
  onCloseExitScreen: () => void;
  onDismissBanner: () => void;
}

export const GreetingAudioBanner: React.FC<GreetingAudioBannerProps> = ({
  enabled,
  playingKind,
  autoplayBlocked,
  audioUnavailable,
  statusMessage,
  bannerDismissed,
  exitScreenVisible,
  onPlaySalam,
  onPlayKhudaHafiz,
  onTriggerExit,
  onCloseExitScreen,
  onDismissBanner,
}) => {
  return (
    <>
      {enabled && !bannerDismissed && (
        <section
          aria-label="Salam and Khuda Hafiz audio greeting"
          className="mx-auto max-w-5xl px-4 pt-4 sm:px-6"
        >
          <div className="rounded-2xl border border-gold/55 bg-card p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-baseline gap-2">
                  <span lang="ar" dir="rtl" className="font-arabic text-lg text-brand-ink">
                    السَّلَامُ عَلَيْكُمْ
                  </span>
                  <span aria-hidden="true" className="text-gold text-xs">
                    ·
                  </span>
                  <span className="text-xs font-semibold text-muted">
                    Salam on Open · Khuda Hafiz on Exit
                  </span>
                </div>

                <h2 className="mt-0.5 text-sm font-bold text-ink sm:text-base">
                  Assalamu Alaikum — Welcome to MadinahVerse
                </h2>

                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {autoplayBlocked
                    ? 'Browser autoplay paused launch sound — tap "Play Salam Audio" below to listen to the real Assalamu Alaikum greeting.'
                    : audioUnavailable
                      ? 'Greeting audio file could not load right now — written Salam & Khuda Hafiz remains ready.'
                      : statusMessage ??
                        'Assalamu Alaikum plays automatically on opening; Khuda Hafiz plays when closing or leaving (zero AI voice).'}
                </p>
              </div>

              <button
                type="button"
                onClick={onDismissBanner}
                aria-label="Dismiss greeting audio banner"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-inset text-muted transition-colors hover:border-brand-ink hover:text-ink cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onPlaySalam}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  playingKind === 'salam' || autoplayBlocked
                    ? 'bg-brand text-on-brand hover:bg-brand-deep'
                    : 'border border-brand-ink/55 bg-inset text-brand-ink hover:bg-brand hover:text-on-brand'
                }`}
              >
                <Volume2 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                <span>
                  {playingKind === 'salam' ? 'Playing Salam…' : 'Play Salam Audio'}
                </span>
              </button>

              <button
                type="button"
                onClick={onPlayKhudaHafiz}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  playingKind === 'khuda-hafiz'
                    ? 'border-gold bg-brand text-on-brand'
                    : 'border-line bg-inset text-ink hover:border-brand-ink'
                }`}
              >
                <Volume2 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                <span>
                  {playingKind === 'khuda-hafiz'
                    ? 'Playing Khuda Hafiz…'
                    : 'Play Khuda Hafiz Audio'}
                </span>
              </button>

              <button
                type="button"
                onClick={onTriggerExit}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line bg-inset px-4 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink cursor-pointer"
              >
                <LogOut className="h-4 w-4 text-gold rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
                <span>Khuda Hafiz / Exit</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {exitScreenVisible && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="farewell-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-canvas p-4 sm:p-6"
        >
          <div className="w-full max-w-md rounded-2xl border border-gold/60 bg-card p-6 text-center sm:p-8">
            <div className="mx-auto flex justify-center">
              <GeometricEmblem className="h-14 w-14" />
            </div>

            <p lang="ur" dir="rtl" className="mt-4 font-arabic text-3xl text-brand-ink">
              خُدَا حَافِظ
            </p>
            <h2
              id="farewell-dialog-title"
              className="mt-2 text-2xl font-bold tracking-tight text-ink"
            >
              Khuda Hafiz · Allah Hafiz
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              May Allah keep you in His protection and bless your day until you return to
              MadinahVerse. You may close this tab or window anytime.
            </p>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={onPlayKhudaHafiz}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-line bg-inset px-4 py-2.5 text-xs font-semibold text-brand-ink hover:border-brand-ink cursor-pointer"
              >
                <Volume2 className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                <span>
                  {playingKind === 'khuda-hafiz'
                    ? 'Playing Khuda Hafiz…'
                    : 'Play Khuda Hafiz Audio'}
                </span>
              </button>

              <button
                type="button"
                onClick={onCloseExitScreen}
                className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold text-on-brand hover:bg-brand-deep cursor-pointer"
              >
                Return to App
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
