export const pageStyles = {
  topBar: "mx-auto flex min-h-[38px] w-[min(1220px,calc(100%-96px))] items-center justify-between border-b border-white/10 font-mono text-[9px] tracking-[0.08em] text-slate-300 sm:w-[calc(100%-48px)] max-[640px]:w-[calc(100%-32px)]",
  header: "mx-auto flex h-[83px] w-[min(1220px,calc(100%-96px))] items-center justify-between gap-7 sm:w-[calc(100%-48px)] max-[640px]:w-[calc(100%-32px)]",
  search: "ml-auto flex h-9 w-[205px] items-center gap-2 rounded-lg border border-white/10 bg-slate-950/70 px-2.5 text-slate-300 md:ml-0",
  featureGrid: "relative grid min-w-0 place-items-center",
  latestSection: "mx-auto mt-12 w-[min(1220px,calc(100%-96px))] sm:w-[calc(100%-48px)] max-[640px]:w-[calc(100%-32px)]",
  storyGrid: "blog-story-grid grid gap-8 md:grid-cols-2 xl:grid-cols-3",
  emptyState: "blog-empty-state grid min-h-[230px] place-items-center rounded-2xl border border-dashed border-violet-400/20 bg-slate-950/40 text-center text-slate-300",
  dialogBackdrop: "fixed inset-0 z-20 grid place-items-center bg-slate-950/60 p-5 backdrop-blur-sm",
  dialogImage: "blog-dialog-image min-h-[190px] bg-cover bg-center md:min-h-[360px]",
} as const;
