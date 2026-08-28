// Read the most recent submission snapshot stored by Booking.tsx (sessionStorage)
// This lets the Success page render the receipt without keeping a real backend.

import type { BookingSubmission } from '../types';

const KEY = 'geek1903:last-submission';

export function saveSubmissionSnapshot(s: BookingSubmission): void {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}

export function loadSubmissionSnapshot(id?: string): BookingSubmission | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as BookingSubmission;
    if (id && parsed.id !== id) return null;
    return parsed;
  } catch {
    return null;
  }
}
