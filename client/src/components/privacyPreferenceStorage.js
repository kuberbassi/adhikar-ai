export const PREFERENCE_KEY = 'adhikar-analytics-preference-v2';
export function readAnalyticsPreference() {
  try { return localStorage.getItem(PREFERENCE_KEY); } catch { return null; }
}
