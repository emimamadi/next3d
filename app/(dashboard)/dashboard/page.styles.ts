export const pageStyles = {
  loading: "min-h-screen bg-paper px-6 py-12 text-ink",
  page: "min-h-screen bg-paper text-ink",
  shell: "mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12",
  card: "rounded-2xl border border-white/10 bg-[#171914] p-5 sm:p-6",
  primaryButton: "rounded-full bg-acid px-4 py-2 text-xs font-semibold text-paper hover:bg-[#e0ff86]",
  secondaryButton: "rounded-full border border-white/15 px-4 py-2 text-xs text-[#c5c6bf] hover:border-acid/60 hover:text-acid",
  dangerButton: "rounded-lg border border-white/10 px-3 py-1.5 text-xs text-[#c5c6bf] transition hover:border-red-400/50 hover:text-red-200",
  form: "mt-4 space-y-4 rounded-xl border border-acid/30 bg-paper p-4",
} as const;
