'use client';

import { useState } from 'react';
import styles from './page.module.css';
import { pageStyles as tailwindStyles } from './page.styles';

export default function LogoutPage() {
  const [loggingOut, setLoggingOut] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    setLoggingOut(true);
    setError("");
    try {
      const response = await fetch("/api/auth/logout", { method: "POST" });
      if (!response.ok) throw new Error("Logout request failed");
      window.location.assign('/dashboard/login');
    } catch {
      setError("Unable to log out. Please try again.");
      setLoggingOut(false);
    }
  }

  return (
    <main className={`${styles.main} flex items-center justify-center px-5`}>
      <section className={tailwindStyles.panel}>
        <div className="mx-auto mb-6 flex size-14 items-center justify-center rounded-full border border-acid/30 bg-acid/10 text-2xl text-acid" aria-hidden="true">
          ↪
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-acid">FORME / Session</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Log out?</h1>
        <p className="mt-3 text-sm leading-6 text-muted">
          You will be signed out of the content studio and returned to the login page.
        </p>
        {error && <p className="mt-3 text-sm text-red-300" role="alert">{error}</p>}
        <div className={tailwindStyles.actions}>
          <a
            href="/dashboard"
            className="rounded-full border border-white/15 px-5 py-2.5 text-sm text-[#c5c6bf] transition hover:border-white/30 hover:text-ink"
          >
            Cancel
          </a>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="rounded-full bg-acid px-5 py-2.5 text-sm font-semibold text-paper transition hover:bg-[#e0ff86] disabled:cursor-wait disabled:opacity-70"
          >
            {loggingOut ? 'Logging out…' : 'Log out'}
          </button>
        </div>
      </section>
    </main>
  );
}
