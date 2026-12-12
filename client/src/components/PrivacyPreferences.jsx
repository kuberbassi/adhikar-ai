import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from '@phosphor-icons/react';

import { PREFERENCE_KEY, readAnalyticsPreference } from './privacyPreferenceStorage';

export default function PrivacyPreferences({ onPreferenceChange }) {
  const [visible, setVisible] = useState(() => readAnalyticsPreference() === null);
  useEffect(() => {
    const open = () => setVisible(true);
    window.addEventListener('adhikar:privacy-settings', open);
    return () => window.removeEventListener('adhikar:privacy-settings', open);
  }, []);

  const choose = (enabled) => {
    const previous = readAnalyticsPreference();
    try { localStorage.setItem(PREFERENCE_KEY, enabled ? 'allow' : 'decline'); } catch { /* Continue for this visit. */ }
    setVisible(false);
    onPreferenceChange(enabled);
    // The analytics script stays loaded after mounting; a reload stops it when disabled.
    if (!enabled && previous === 'allow') window.location.reload();
  };

  if (!visible) return null;
  return (
    <aside className="privacy-notice" aria-labelledby="privacy-notice-title" aria-describedby="privacy-notice-description">
      <div className="privacy-notice-heading"><ShieldCheck size={22} aria-hidden="true" /><h2 id="privacy-notice-title">Your privacy choices</h2></div>
      <p id="privacy-notice-description">We use optional, cookie-free Vercel analytics to understand visits. Your choice is saved in this browser. Case information is processed separately when you use the service.</p>
      <Link to="/privacy" onClick={() => setVisible(false)}>Read the privacy policy</Link>
      <div className="privacy-notice-actions">
        <button type="button" className="privacy-allow" onClick={() => choose(true)}>Allow analytics</button>
        <button type="button" className="privacy-decline" onClick={() => choose(false)}>Decline analytics</button>
      </div>
    </aside>
  );
}
