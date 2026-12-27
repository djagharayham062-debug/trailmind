import { useSyncExternalStore } from 'react';
import type { CountryCode, EmergencyService } from '../data/emergency';

/** What the hiker has saved for one country. */
export interface CountrySettings {
  services: EmergencyService[];
  /** ISO date the hiker confirmed the numbers; null until they do. */
  confirmedOn: string | null;
}

export interface AppState {
  language: 'en' | 'ar' | null;
  country: CountryCode | null;
  countrySettings: Partial<Record<CountryCode, CountrySettings>>;
  contact: { name: string; phone: string } | null;
  checked: string[];
  hike: { trailId: string; startedAt: number } | null;
}

const KEY = 'trailmind:v1';
const initial: AppState = {
  language: null,
  country: null,
  countrySettings: {},
  contact: null,
  checked: [],
  hike: null,
};

function load(): AppState {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? 'null');
    return saved && typeof saved === 'object' ? { ...initial, ...saved } : initial;
  } catch {
    return initial; // Storage blocked or corrupted: start clean.
  }
}

let state = load();
const listeners = new Set<() => void>();

export function setState(patch: Partial<AppState>) {
  state = { ...state, ...patch };
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Storage full or blocked: keep working in memory for this visit.
  }
  listeners.forEach((listener) => listener());
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Everything here stays on the device; nothing is sent to a server. */
export const useAppState = () => useSyncExternalStore(subscribe, () => state);
