import React, { useState } from 'react';
import { Check, LogIn, LogOut, Pencil, UserCheck, UserRound } from 'lucide-react';
import type { LocalAccountProfile } from '../hooks/useLocalAccount';

interface AccountSettingsCardProps {
  profile: LocalAccountProfile;
  onSignIn: (name: string, email?: string) => boolean;
  onContinueAsGuest: () => void;
  onFeedback: (message: string) => void;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'JK';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const AccountSettingsCard: React.FC<AccountSettingsCardProps> = ({
  profile,
  onSignIn,
  onContinueAsGuest,
  onFeedback,
}) => {
  const [formOpen, setFormOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState(profile.name);
  const [emailDraft, setEmailDraft] = useState(profile.email);
  const [formError, setFormError] = useState<string | null>(null);

  const isSignedIn = profile.mode === 'signed_in' && profile.name.trim().length > 0;

  const openSignInForm = () => {
    setNameDraft(profile.name);
    setEmailDraft(profile.email);
    setFormError(null);
    setFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onSignIn(nameDraft, emailDraft);
    if (!ok) {
      setFormError('Please enter your name to sign in.');
      return;
    }
    setFormError(null);
    setFormOpen(false);
    onFeedback(`Signed in as ${nameDraft.trim()}.`);
  };

  const handleSwitchToGuest = () => {
    onContinueAsGuest();
    setFormOpen(false);
    setFormError(null);
    onFeedback('Continuing in Guest mode. All app features remain unlocked.');
  };

  return (
    <section
      aria-labelledby="account-signin-heading"
      className="rounded-2xl border border-line bg-card p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {isSignedIn ? (
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand text-sm font-bold text-gold">
              {getInitials(profile.name)}
            </span>
          ) : (
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-inset text-brand-ink">
              <UserRound className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
            </span>
          )}

          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 id="account-signin-heading" className="text-base font-bold text-ink">
                Account &amp; Guest Access
              </h3>
              <span className="rounded-md border border-line bg-inset px-2 py-0.5 text-[11px] font-semibold text-brand-ink">
                Optional
              </span>
            </div>
            <p className="mt-0.5 text-xs text-muted">
              Sign in with a personal profile or continue as Guest — every feature stays 100% open.
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
            isSignedIn
              ? 'border-gold/60 bg-brand text-on-brand'
              : 'border-line bg-inset text-brand-ink'
          }`}
        >
          <UserCheck
            className={`h-3.5 w-3.5 ${isSignedIn ? 'text-gold' : 'text-brand-ink'}`}
            strokeWidth={2}
            aria-hidden="true"
          />
          <span>{isSignedIn ? 'Signed In' : 'Guest Mode'}</span>
        </span>
      </div>

      {!formOpen && (
        <div className="mt-4 rounded-xl border border-line bg-inset p-4">
          {isSignedIn ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-ink">{profile.name}</p>
                <p className="truncate text-xs text-muted">
                  {profile.email ? profile.email : 'Local personal profile on this device'}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={openSignInForm}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-line bg-card px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5 text-gold" strokeWidth={2} aria-hidden="true" />
                  <span>Edit Profile</span>
                </button>
                <button
                  type="button"
                  onClick={handleSwitchToGuest}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-line bg-card px-3.5 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-ink cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5 text-muted" strokeWidth={2} aria-hidden="true" />
                  <span>Continue as Guest</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-bold text-ink">Currently browsing as Guest</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted">
                  Quran, Zikr-e-Mustafa ﷺ, Tasbeeh, Prayer Times, Azan, Hadees, and Library all work
                  with zero sign-in required.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={openSignInForm}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep cursor-pointer"
                >
                  <LogIn className="h-4 w-4 text-gold" strokeWidth={2} aria-hidden="true" />
                  <span>Sign In</span>
                </button>
                <button
                  type="button"
                  onClick={handleSwitchToGuest}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-line bg-card px-3.5 py-2 text-xs font-semibold text-brand-ink transition-colors hover:border-brand-ink cursor-pointer"
                >
                  <Check className="h-3.5 w-3.5 text-gold" strokeWidth={2.2} aria-hidden="true" />
                  <span>Keep Guest Mode</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          className="mt-4 space-y-3 rounded-xl border border-line bg-inset p-4"
        >
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="account-name-input"
                className="block text-xs font-semibold text-ink"
              >
                Display Name
              </label>
              <input
                id="account-name-input"
                type="text"
                maxLength={60}
                value={nameDraft}
                onChange={(e) => {
                  setNameDraft(e.target.value);
                  if (formError) setFormError(null);
                }}
                placeholder="e.g. Salman"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line bg-card px-3 py-2 text-sm font-semibold text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="account-email-input"
                className="block text-xs font-semibold text-ink"
              >
                Email (optional)
              </label>
              <input
                id="account-email-input"
                type="email"
                maxLength={100}
                value={emailDraft}
                onChange={(e) => setEmailDraft(e.target.value)}
                placeholder="Optional personal note"
                className="mt-1.5 min-h-[44px] w-full rounded-xl border border-line bg-card px-3 py-2 text-sm font-semibold text-ink placeholder:text-muted focus:border-brand-ink focus:outline-none"
              />
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-semibold text-danger">
              {formError}
            </p>
          )}

          <p className="text-[11px] leading-relaxed text-muted">
            Saved strictly on this device for your personal greeting — never uploaded or required to
            unlock any screen.
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand px-4 py-2 text-xs font-semibold text-on-brand transition-colors hover:bg-brand-deep cursor-pointer"
            >
              <Check className="h-4 w-4 text-gold" strokeWidth={2.2} aria-hidden="true" />
              <span>Save Profile</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setFormOpen(false);
                setFormError(null);
              }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-line bg-card px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-brand-ink cursor-pointer"
            >
              Continue as Guest
            </button>
          </div>
        </form>
      )}
    </section>
  );
};
