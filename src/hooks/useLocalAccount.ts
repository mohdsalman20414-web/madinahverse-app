import { useCallback, useEffect, useState } from 'react';

export interface LocalAccountProfile {
  mode: 'guest' | 'signed_in';
  name: string;
  email: string;
  signedInAt: string | null;
}

const ACCOUNT_STORAGE_KEY = 'jannat_ka_safar_account_v1';

const DEFAULT_GUEST_PROFILE: LocalAccountProfile = {
  mode: 'guest',
  name: '',
  email: '',
  signedInAt: null,
};

function loadAccountProfile(): LocalAccountProfile {
  try {
    const raw = window.localStorage.getItem(ACCOUNT_STORAGE_KEY);
    if (!raw) return DEFAULT_GUEST_PROFILE;
    const parsed = JSON.parse(raw) as Partial<LocalAccountProfile>;
    if (parsed.mode === 'signed_in' && typeof parsed.name === 'string' && parsed.name.trim()) {
      return {
        mode: 'signed_in',
        name: parsed.name.trim().slice(0, 60),
        email: typeof parsed.email === 'string' ? parsed.email.trim().slice(0, 100) : '',
        signedInAt: typeof parsed.signedInAt === 'string' ? parsed.signedInAt : null,
      };
    }
    return DEFAULT_GUEST_PROFILE;
  } catch {
    return DEFAULT_GUEST_PROFILE;
  }
}

export function useLocalAccount() {
  const [profile, setProfile] = useState<LocalAccountProfile>(loadAccountProfile);

  useEffect(() => {
    try {
      window.localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  const signIn = useCallback((nameInput: string, emailInput = '') => {
    const cleanName = nameInput.trim().slice(0, 60);
    if (!cleanName) return false;
    const cleanEmail = emailInput.trim().slice(0, 100);
    setProfile({
      mode: 'signed_in',
      name: cleanName,
      email: cleanEmail,
      signedInAt: new Date().toISOString(),
    });
    return true;
  }, []);

  const continueAsGuest = useCallback(() => {
    setProfile(DEFAULT_GUEST_PROFILE);
  }, []);

  return {
    profile,
    signIn,
    continueAsGuest,
  };
}
