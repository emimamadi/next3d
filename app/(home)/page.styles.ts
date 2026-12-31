export const pageStyles = {
  nav: "absolute left-1/2 flex -translate-x-1/2 items-center gap-8 max-[760px]:hidden",
  navLink: "text-xs text-[#c5c6bf] transition-colors hover:text-acid focus-visible:text-acid motion-reduce:transition-none",
  mobileLink: "rounded-2xl px-4 py-3 text-[13px] text-[#d3d4ce] transition-colors hover:bg-[rgba(255,255,255,0.06)] hover:text-acid",
  heroCopy: "relative z-[2] self-center pb-[34px] max-[760px]:self-start max-[760px]:p-0",
  eyebrow: "m-0 font-mono text-[10px] leading-[1.6] tracking-[0.11em] text-muted uppercase",
  heroTitle: "mt-[27px] mb-[22px] max-w-[760px] text-[clamp(56px,7.2vw,104px)] font-medium leading-[0.92] tracking-[-0.09em] text-balance max-[760px]:mt-[22px] max-[760px]:mb-[18px] max-[760px]:text-[clamp(58px,12vw,82px)]",
  heroDescription: "m-0 max-w-[365px] text-[13px] leading-[1.85] text-[#a6a79f] max-[760px]:max-w-[330px] max-[760px]:text-[12px]",
  workTitle: "mt-3 mb-0 text-[clamp(38px,5.2vw,68px)] font-medium leading-none tracking-[-0.075em]",
  carouselFrame: "relative h-[clamp(360px,48vw,570px)] [perspective:1300px] [transform-style:preserve-3d] max-[760px]:h-[min(93vw,470px)] max-[760px]:min-h-[340px] max-[420px]:min-h-[310px]",
  progressLabel: "flex items-center gap-3 font-mono text-[9px] text-[#93958d]",
  footerBrand: "inline-flex items-center gap-[11px] font-sans text-[13px] font-extrabold tracking-[0.16em] text-ink",
  ctaLink: "mt-[27px] inline-flex items-center gap-6 text-[11px] underline decoration-[rgba(242,240,233,0.4)] decoration-1 underline-offset-[8px] transition-colors hover:text-acid hover:decoration-acid motion-reduce:transition-none",
} as const;
