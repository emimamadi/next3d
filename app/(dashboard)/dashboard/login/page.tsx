'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import styles from './page.module.css';
import { pageStyles as tailwindStyles } from './page.styles';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, remember }),
      });
      const result: { error?: string } = await response.json();

      if (!response.ok) {
        setError(result.error ?? "Unable to sign in.");
        return;
      }

      const next = new URLSearchParams(window.location.search).get("next");
      router.replace(next && next.startsWith("/dashboard") ? next : "/dashboard");
    } catch {
      setError("Unable to reach the sign-in service. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className={`${styles.main} grid place-items-center`}>
      <div className={`${styles.shell} grid rounded-4xl lg:grid-cols-[1.1fr_0.9fr]`} aria-label="3D login panel">
        <div className={tailwindStyles.visualPanel}>
          <div className={`${styles.art} mx-auto flex flex-col justify-between`}>
            <div className="flex items-start justify-between px-5 pt-5 font-mono text-[10px] tracking-[0.22em] text-slate-200/80">
              <span>LIVE ORBIT</span>
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-slate-800/40 px-3 py-1.5 text-[10px] tracking-[0.16em]">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_18px_rgba(96,240,200,0.8)]" aria-hidden="true" />
                ONLINE
              </span>
            </div>

            <div className="flex flex-1 items-center justify-center px-4 pb-2">
              <div className="grid place-items-center perspective-[1000px]">
                <div className="col-start-1 row-start-1 h-[min(78%,350px)] w-[min(78%,350px)] rounded-full border border-violet-200/70" style={{ transform: "rotateX(72deg) rotateZ(14deg)" }} />
                <div className="col-start-1 row-start-1 h-[min(62%,290px)] w-[min(62%,290px)] rounded-full border border-cyan-200/60" style={{ transform: "rotateY(78deg) rotateZ(-18deg)" }} />
                <div className={`${styles.orb} col-start-1 row-start-1`}>
                  <div className="h-[96%] w-[96%] rounded-full bg-[radial-gradient(circle,rgba(124,230,255,0.5),rgba(93,96,255,0.18)_46%,transparent_70%)]" />
                </div>
                <div className="col-start-1 row-start-1 h-70 w-70 rounded-full border border-white/30" style={{ transform: "rotateX(72deg) rotateY(58deg)" }} />
                <div className="col-start-1 row-start-1 h-55 w-55 rounded-full border border-white/20" style={{ transform: "rotateY(62deg) rotateX(64deg)" }} />
              </div>
            </div>

            <div className="mb-4 flex justify-center">
              <div className="rounded-full border border-violet-200/20 bg-slate-900/60 px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] text-slate-200">SYNC / NEBULA</div>
            </div>
          </div>
        </div>

        <div className={tailwindStyles.formPanel}>
          <div className="w-full max-w-105">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-violet-300">Access portal</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.06em] text-white">Welcome back</h1>
            <p className="mt-2 text-sm text-slate-300">Sign in to continue to your workspace.</p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div>
                <label className="mb-2 block text-xs font-medium text-slate-300" htmlFor="username">Username</label>
                <input
                  id="username"
                  type="text"
                  required
                  autoComplete="username"
                  value={username}
                  onChange={(event) => setUsername(event.target.value)}
                  placeholder="Enter username"
                  className={styles.input}
                />
              </div>

              <div>
                <label className="mb-2 block text-xs font-medium text-slate-300" htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter password"
                  className={styles.input}
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <label className="inline-flex items-center gap-2 text-sm text-slate-300" htmlFor="remember">
                  <input
                    id="remember"
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 rounded border-white/10 bg-slate-900 text-violet-400 focus:ring-violet-400"
                  />
                  <span>Remember me</span>
                </label>
                <a href="#" className="text-sm text-violet-300 hover:text-violet-200">Forgot password?</a>
              </div>

              <button type="submit" disabled={submitting} className="mt-2 w-full rounded-xl bg-linear-to-r from-violet-500 to-indigo-500 px-4 py-3 text-sm font-medium text-white shadow-[0_12px_28px_rgba(99,102,241,0.35)] transition-transform hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-70">
                {submitting ? "Signing in…" : "Sign in"}
              </button>

              <div className="my-4 flex items-center gap-3">
                <span className="h-px flex-1 bg-white/10" />
                <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-slate-400">or continue with</span>
                <span className="h-px flex-1 bg-white/10" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button type="button" className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-violet-400/30 hover:text-white">Google</button>
                <button type="button" className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-violet-400/30 hover:text-white">GitHub</button>
              </div>

              {error && (
                <p className="mt-4 rounded-xl border border-red-400/30 bg-red-500/10 px-3 py-2 text-sm text-red-200" role="alert">
                  {error}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
