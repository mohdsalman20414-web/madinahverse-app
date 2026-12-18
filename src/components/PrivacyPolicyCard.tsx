import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  Database,
  Globe,
  ScrollText,
  ShieldCheck,
} from 'lucide-react';

interface PrivacyPolicyCardProps {
  onBackToSettings: () => void;
}

export const PrivacyPolicyCard: React.FC<PrivacyPolicyCardProps> = ({ onBackToSettings }) => {
  return (
    <div className="space-y-6">
      {/* Header Card */}
      <section className="rounded-2xl border border-line bg-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
          <button
            type="button"
            onClick={onBackToSettings}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-inset px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" strokeWidth={2} aria-hidden="true" />
            <span>Back to Settings</span>
          </button>

          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink">
            <ShieldCheck className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
            <span>Privacy-First PWA</span>
          </span>
        </div>

        <p className="mt-4 text-xs font-semibold tracking-wide text-gold">
          Jannat Ka Safar · Transparency &amp; Guidelines
        </p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-ink">
          Privacy Policy &amp; Conditions
        </h2>
        <p className="mt-1.5 text-xs leading-relaxed text-muted">
          Simple, plain-language overview of how your local device data, external audio streams, and
          Islamic reference materials work inside Jannat Ka Safar.
        </p>
      </section>

      {/* Section 1: What Stays on Your Device */}
      <section
        aria-labelledby="privacy-local-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-gold">
            <Database className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <h3 id="privacy-local-heading" className="text-base font-bold text-ink">
            1. What Stays on Your Device
          </h3>
        </div>

        <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-ink sm:text-sm">
          <li className="rounded-xl border border-line bg-inset p-3.5">
            <span className="font-bold text-brand-ink">Stored Locally Only:</span> Your Send
            Durood counters, Digital Tasbeeh tallies, Quran bookmarks and Last Read position, Hadees
            &amp; Scholar book bookmarks, daily Sunnah checklist, reading font size, appearance
            theme, prayer location/offsets, and Azan preferences are saved strictly in your
            browser&apos;s local storage on your own device.
          </li>
          <li className="rounded-xl border border-line bg-inset p-3.5">
            <span className="font-bold text-brand-ink">No Mandatory Accounts &amp; Zero Trackers:</span>{' '}
            Jannat Ka Safar works completely in Guest mode without requiring sign-in. Any optional
            display name or note entered under Settings &gt; Account stays strictly on this device
            and is never sent to advertising networks.
          </li>
          <li className="rounded-xl border border-line bg-inset p-3.5">
            <span className="font-bold text-brand-ink">Optional GPS Permission:</span> Location
            access is only requested if you tap GPS inside Prayer Times or Qibla Compass. Coordinates
            stay on your device solely to calculate local prayer times and Qibla direction.
          </li>
        </ul>
      </section>

      {/* Section 2: External Audio & Text Streams */}
      <section
        aria-labelledby="privacy-streams-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
            <Globe className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <h3 id="privacy-streams-heading" className="text-base font-bold text-ink">
            2. External Public Audio &amp; Quran Streams
          </h3>
        </div>

        <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-ink sm:text-sm">
          <p className="rounded-xl border border-line bg-inset p-3.5">
            When you press Play for Quran Tilawat or Azan recordings, your browser streams public
            audio files directly from established Islamic audio hosts (such as Islamic Network CDN
            for Qari recitations and public Azan MP3 recordings). Like any internet request, those
            servers receive your device&apos;s standard network request to deliver the audio file.
          </p>
          <p className="rounded-xl border border-line bg-inset p-3.5">
            <span className="font-bold text-brand-ink">No AI Voice Synthesis:</span> Audio features
            exclusively play real human recitations and recordings. No synthetic AI text-to-speech is
            used anywhere in the app.
          </p>
        </div>
      </section>

      {/* Section 3: Authentic Content & Attribution */}
      <section
        aria-labelledby="privacy-content-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
            <BookOpen className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <h3 id="privacy-content-heading" className="text-base font-bold text-ink">
            3. Authentic Content &amp; Attribution
          </h3>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
          All Quranic Surahs, Paras, Hadees narrations (with book references), Zikr-e-Mustafa ﷺ
          sections, and summaries/excerpts from the works of Aala Hazrat Imam Ahmad Raza Khan and
          Tajush Shariah Mufti Akhtar Raza Khan Azhari are presented respectfully for reading and
          remembrance.
        </p>
      </section>

      {/* Section 4: Terms & Conditions */}
      <section
        aria-labelledby="privacy-terms-heading"
        className="rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
            <ScrollText className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
          </span>
          <h3 id="privacy-terms-heading" className="text-base font-bold text-ink">
            4. Conditions of Use
          </h3>
        </div>

        <ul className="mt-4 space-y-2 text-xs leading-relaxed text-muted sm:text-sm">
          <li>
            • <span className="font-semibold text-ink">Personal &amp; Educational Use:</span>{' '}
            Jannat Ka Safar is provided freely as a spiritual, educational, and daily worship
            reference tool.
          </li>
          <li>
            • <span className="font-semibold text-ink">Prayer Time Guidance:</span> Solar
            prayer times and Qibla bearings use standard astronomical formulas; please cross-check
            with your local masjid timetable for congregation and Ramadan timings.
          </li>
          <li>
            • <span className="font-semibold text-ink">Browser Storage Control:</span> You
            may clear your saved device counters, bookmarks, and preferences at any time inside
            Settings.
          </li>
        </ul>
      </section>
    </div>
  );
};
