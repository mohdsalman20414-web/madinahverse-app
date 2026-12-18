import React from 'react';
import { Check, RotateCcw } from 'lucide-react';
import { SUNNAH_HABITS } from '../data/sunnahHabits';

interface SunnahChecklistCardProps {
  completedIds: string[];
  completedCount: number;
  totalCount: number;
  onToggleHabit: (id: string) => void;
  onResetToday: () => void;
}

export const SunnahChecklistCard: React.FC<SunnahChecklistCardProps> = ({
  completedIds,
  completedCount,
  totalCount,
  onToggleHabit,
  onResetToday,
}) => {
  const progressRatio = totalCount > 0 ? Math.min(1, completedCount / totalCount) : 0;
  const progressPercent = Math.round(progressRatio * 100);

  return (
    <section
      aria-labelledby="sunnah-checklist-heading"
      className="rounded-2xl border border-line bg-card p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wide text-gold">
            Daily Character
          </p>
          <h2
            id="sunnah-checklist-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-ink"
          >
            Daily Sunnah Checklist
          </h2>
          <p className="mt-1 text-xs font-medium text-muted tabular-nums">
            <span className="font-bold text-brand-ink">
              {completedCount} of {totalCount}
            </span>{' '}
            completed today ({progressPercent}%)
          </p>
        </div>

        {completedCount > 0 && (
          <button
            type="button"
            onClick={onResetToday}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-line bg-inset px-3.5 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-brand-ink hover:text-ink whitespace-nowrap cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>Reset Today</span>
          </button>
        )}
      </div>

      {/* Crisp Progress Bar */}
      <div
        className="mt-4 h-2 w-full overflow-hidden rounded-full border border-line bg-inset"
        role="progressbar"
        aria-valuenow={completedCount}
        aria-valuemin={0}
        aria-valuemax={totalCount}
        aria-label="Daily Sunnah progress"
      >
        <div
          className="h-full origin-left rounded-full bg-gold transition-transform duration-150"
          style={{ transform: `scaleX(${progressRatio})` }}
        />
      </div>

      {/* Checklist Items */}
      <div className="mt-5 divide-y divide-line border-t border-b border-line">
        {SUNNAH_HABITS.map((habit) => {
          const isChecked = completedIds.includes(habit.id);

          return (
            <button
              key={habit.id}
              type="button"
              onClick={() => onToggleHabit(habit.id)}
              aria-pressed={isChecked}
              className={`flex min-h-[64px] w-full items-center gap-3.5 px-3 py-3 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-brand-ink cursor-pointer ${
                isChecked ? 'bg-tint' : 'hover:bg-inset'
              }`}
            >
              <span
                aria-hidden="true"
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                  isChecked
                    ? 'border-brand bg-brand text-gold'
                    : 'border-gold/70 bg-inset text-transparent'
                }`}
              >
                <Check className="h-4 w-4" strokeWidth={2.5} />
              </span>

              <div className="min-w-0 flex-1">
                <div
                  className={`text-sm font-bold tracking-tight ${
                    isChecked ? 'text-brand-ink' : 'text-ink'
                  }`}
                >
                  {habit.title}
                </div>
                <div className="mt-0.5 text-xs leading-relaxed text-muted">
                  {habit.detail}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Progress saves locally on your device and starts fresh automatically each day.
      </p>
    </section>
  );
};
