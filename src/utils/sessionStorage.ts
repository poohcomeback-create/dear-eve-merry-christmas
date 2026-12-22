import { BoxAnswer, BoxNumber, LocalPreviewSubmission } from '../types';

const STORAGE_KEY = 'eve_christmas_gift_local_preview_v1';

/**
 * NOTE: Because Firebase setup was declined, this module strictly stores
 * preview answers in THIS browser's localStorage only. It is NOT connected
 * to Firebase Firestore or any remote database and MUST NOT be presented
 * as cloud-saved data.
 */
export function loadLocalPreviewSubmissions(): LocalPreviewSubmission[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalPreviewSubmission(answers: Partial<Record<BoxNumber, BoxAnswer>>): LocalPreviewSubmission {
  const entry: LocalPreviewSubmission = {
    id: `local-${Date.now()}`,
    submittedAt: new Date().toISOString(),
    answers,
    source: 'local_preview_only',
  };

  try {
    const existing = loadLocalPreviewSubmissions();
    const updated = [entry, ...existing].slice(0, 20);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors gracefully
  }

  return entry;
}

export function clearLocalPreviewSubmissions() {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}

export function formatThaiDateTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    return new Intl.DateTimeFormat('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return isoString;
  }
}
