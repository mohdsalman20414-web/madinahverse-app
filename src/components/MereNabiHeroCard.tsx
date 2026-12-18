import React, { useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { RubElHizbOrnament } from './GeometricEmblem';

interface MereNabiHeroCardProps {
  todayCount: number;
  totalCount: number;
  onSendDurood: () => void;
  onResetToday: () => void;
  onOpenZikrEMustafa?: () => void;
}

const DAILY_GOAL = 100;

export const MereNabiHeroCard: React.FC<MereNabiHeroCardProps> = ({
  todayCount,
  totalCount,
  onSendDurood,
  onResetToday,
  onOpenZikrEMustafa,
}) => {
  const [pulseKey, setPulseKey] = useState(0);
  const progressPercent = Math.min(100, Math.round((todayCount / DAILY_GOAL) * 100));

  const handlePress = () => {
    setPulseKey((k) => k + 1);
    onSendDurood();
  };

  return (
    <section
      aria-labelledby="mere-nabi-title"
      className="relative overflow-hidden rounded-2xl border border-gold/45 bg-brand p-6 text-on-brand shadow-sm sm:p-8"
    >
      <div className="pointer-events-none absolute -right-5 -top-5 opacity-70" aria-hidden="true">
        <RubElHizbOrnament className="h-28 w-28 sm:h-32 sm:w-32" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-between gap-6">
        <div>
          <p className="text-xs font-semibold tracking-wide text-gold">
            Zikr-e-Mustafa ﷺ · Daily Salawat &amp; Remembrance
          </p>

          <h2
            id="mere-nabi-title"
            className="mt-1.5 text-2xl font-bold tracking-tight text-on-brand sm:text-3xl"
            style={{ textWrap: 'balance' }}
          >
            Mere NABI{' '}
            <span className="font-arabic font-normal text-gold" aria-label="peace be upon him">
              ﷺ
            </span>
          </h2>

          <p
            className="mt-4 font-arabic text-2xl leading-relaxed text-on-brand sm:text-[26px]"
            lang="ar"
            dir="rtl"
          >
            اللَّهُمَّ صَلِّ عَلَىٰ مُحَمَّدٍ وَعَلَىٰ آلِ مُحَمَّدٍ
          </p>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-on-brand/85">
            Allahumma salli &apos;ala Muhammadin wa &apos;ala ali Muhammad — O Allah, send peace and
            blessings upon Prophet Muhammad ﷺ and his family.
          </p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-medium text-on-brand/80 tabular-nums">
              <span>Daily goal · {DAILY_GOAL} Durood</span>
              <span className="text-gold font-semibold">{progressPercent}%</span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-brand-deep border border-gold/30"
              role="progressbar"
              aria-valuenow={todayCount}
              aria-valuemin={0}
              aria-valuemax={DAILY_GOAL}
              aria-label="Daily Durood progress"
            >
              <div
                className="h-full rounded-full bg-gold transition-transform duration-150 origin-left"
                style={{
                  transform: `scaleX(${Math.min(1, todayCount / DAILY_GOAL)})`,
                }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-6 tabular-nums">
              <div>
                <div className="text-xs font-medium text-on-brand/75">Today</div>
                <div
                  key={pulseKey}
                  className="text-2xl font-bold tracking-tight text-on-brand"
                >
                  {todayCount.toLocaleString()}
                </div>
              </div>

              <div className="h-8 w-px bg-gold/35" aria-hidden="true" />

              <div>
                <div className="text-xs font-medium text-on-brand/75">Lifetime</div>
                <div className="text-2xl font-bold tracking-tight text-gold">
                  {totalCount.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePress}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3 text-sm font-bold tracking-tight text-brand-deep transition-transform duration-150 hover:bg-gold-hover active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-brand sm:flex-initial whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Send Durood</span>
                <span className="font-arabic text-base leading-none" aria-hidden="true">
                  ﷺ
                </span>
              </button>

              {todayCount > 0 && (
                <button
                  type="button"
                  onClick={onResetToday}
                  aria-label="Reset today's Durood count"
                  title="Reset today's count"
                  className="inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-gold/40 bg-brand-deep text-on-brand/85 transition-colors duration-150 hover:border-gold hover:text-on-brand active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" strokeWidth={2} />
                </button>
              )}
            </div>
          </div>

          {onOpenZikrEMustafa && (
            <button
              type="button"
              onClick={onOpenZikrEMustafa}
              className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-gold/40 bg-brand-deep px-4 py-2.5 text-left text-xs font-semibold text-on-brand transition-colors hover:border-gold cursor-pointer"
            >
              <span>Explore Zikr-e-Mustafa ﷺ · Seerah, Shaan &amp; Asma-un-Nabi</span>
              <ChevronRight className="h-4 w-4 shrink-0 text-gold rtl:rotate-180" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
