"use client";

import { useState } from "react";
import { useHomepageContent } from "../homepage-content";
import type { ProjectArt } from "../homepage-content";
import styles from "./page.module.css";
import { pageStyles } from "./page.styles";

type ProjectPosition = "active" | "left" | "right" | "left-far" | "right-far";

const positionStyles: Record<ProjectPosition, string> = {
  active: styles.positionActive,
  left: styles.positionLeft,
  right: styles.positionRight,
  "left-far": styles.positionLeftFar,
  "right-far": styles.positionRightFar,
};

const artworkStyles: Record<ProjectArt, string> = {
  solstice: styles.artSolstice,
  otherworld: styles.artOtherworld,
  "soft-forms": styles.artSoftForms,
  "new-ritual": styles.artNewRitual,
  daydream: styles.artDaydream,
};

function ArrowIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={`size-4.25 ${direction === "left" ? "rotate-180" : ""}`}
    >
      <path d="M4.5 12h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Home() {
  const { content } = useHomepageContent();
  const [activeProject, setActiveProject] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeProjectIndex = content.projects.length
    ? activeProject % content.projects.length
    : 0;

  function moveCarousel(direction: number) {
    if (content.projects.length === 0) return;
    setActiveProject((current) => (current + direction + content.projects.length) % content.projects.length);
  }

  function getPosition(index: number): ProjectPosition {
    const offset = (index - activeProjectIndex + content.projects.length) % content.projects.length;
    if (offset === 0) return "active";
    if (offset === 1) return "right";
    if (offset === content.projects.length - 1) return "left";
    if (offset === 2) return "right-far";
    return "left-far";
  }

  return (
    <main>
      <header className={styles.header}>
        <a className="inline-flex shrink-0 items-center gap-2.75 text-[15px] font-extrabold tracking-[0.16em] text-inherit no-underline" href="#home" aria-label="Forme home">
          <span className="inline-flex h-6 w-6.25 items-center gap-0.5 perspective-[80px]" aria-hidden="true">
            <i className="block h-4.5 w-1.75 skew-y-[-28deg] rotate-y-[-25deg] bg-acid [box-shadow:2px_2px_0_rgba(209,241,106,0.2)]" />
            <i className="block h-5.75 w-1.75 skew-y-28 rotate-y-25 bg-acid [box-shadow:2px_2px_0_rgba(209,241,106,0.2)]" />
            <i className="block h-3.5 w-1.75 skew-y-[-28deg] rotate-y-[-25deg] bg-acid [box-shadow:2px_2px_0_rgba(209,241,106,0.2)]" />
          </span>
          <span>{content.brandName}</span>
        </a>
        <nav className={pageStyles.nav} aria-label="Main navigation">
          <a className={pageStyles.navLink} href="#work">{content.navWorkLabel}</a>
          <a className={pageStyles.navLink} href="#about">{content.navStudioLabel}</a>
          <a className={pageStyles.navLink} href="/blog">Blog</a>
          <a className={pageStyles.navLink} href="/news">News</a>
          <a className={pageStyles.navLink} href="/dashboard/login">Login</a>
        </nav>
        <div className="ml-auto flex items-center gap-2.5">
          <a
            className={styles.talkButton}
            href={`mailto:${content.contactEmail}`}
          >
            Let&apos;s talk <span aria-hidden="true">↗</span>
          </a>
          <button
            className={styles.menuButton}
            type="button"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((isOpen) => !isOpen)}
          >
            <span className="relative block h-3.5 w-4" aria-hidden="true">
              <span className={`absolute left-0 block h-px w-4 bg-current transition-transform ${mobileMenuOpen ? "top-[6px] rotate-45" : "top-[3px]"}`} />
              <span className={`absolute left-0 block h-px w-4 bg-current transition-transform ${mobileMenuOpen ? "top-[6px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
        </div>
        {mobileMenuOpen && (
          <nav
            className={styles.mobileMenu}
            id="mobile-navigation"
            aria-label="Mobile navigation"
          >
            <a className={pageStyles.mobileLink} href="#work" onClick={() => setMobileMenuOpen(false)}>{content.navWorkLabel}</a>
            <a className={pageStyles.mobileLink} href="#about" onClick={() => setMobileMenuOpen(false)}>{content.navStudioLabel}</a>
            <a className={pageStyles.mobileLink} href="/blog" onClick={() => setMobileMenuOpen(false)}>Blog</a>
            <a className={pageStyles.mobileLink} href="/news" onClick={() => setMobileMenuOpen(false)}>News</a>
            <a className={pageStyles.mobileLink} href="/dashboard/login" onClick={() => setMobileMenuOpen(false)}>Login</a>
          </nav>
        )}
      </header>

      <section
        className={styles.hero}
        id="home"
        aria-labelledby="hero-title"
      >
        <div className={pageStyles.heroCopy}>
          <p className={pageStyles.eyebrow}>
            <span className="mr-2 mb-px inline-block size-[6px] rounded-full bg-acid shadow-[0_0_12px_rgba(209,241,106,0.6)]" />
            {content.heroEyebrow}
          </p>
          <h1 className={pageStyles.heroTitle}>
            {content.heroTitleLine1}
            <br />
            {content.heroTitleLine2} <span className="font-normal text-acid italic tracking-[-0.09em]">{content.heroAccent}</span>
          </h1>
          <p className={pageStyles.heroDescription}>
            {content.heroDescription}
          </p>
          <a
            className={`${styles.ctaLink} transition-colors duration-[180ms] hover:text-acid hover:decoration-acid motion-reduce:transition-none`}
            href="#work"
          >
            {content.heroCta} <span className="text-acid" aria-hidden="true">↓</span>
          </a>
        </div>

        <div className={styles.heroArt} aria-hidden="true">
          <div className={styles.heroGrid} />
          <div className={styles.heroSphere}>
            <div className="absolute inset-[7%_15%_12%_7%] rotate-[33deg] rounded-[44%_56%_52%_48%/40%_45%_55%_60%] border border-[rgba(245,255,213,0.45)]" />
            <div className="absolute top-[29%] left-[-2%] h-[38%] w-[104%] rotate-[-28deg] rotate-x-[64deg] rounded-[50%] border border-[rgba(211,244,143,0.55)] shadow-[0_0_25px_rgba(209,241,106,0.12)]" />
            <div className="absolute inset-0 rounded-[inherit] bg-[linear-gradient(130deg,transparent_36%,rgba(5,9,6,0.18)_37%,transparent_61%)]" />
            <div className="absolute top-[14%] left-[24%] h-[12%] w-[28%] rotate-[-30deg] rounded-[50%] bg-[rgba(255,255,255,0.28)] blur-[17px]" />
          </div>
          <div className="absolute top-[49%] left-[52%] h-[33%] w-[84%] rounded-[50%] border border-[rgba(216,249,140,0.43)] [transform:translate(-50%,-50%)_rotate(-34deg)_rotateX(66deg)]" />
          <div className="absolute top-[49%] left-[52%] h-[43%] w-[93%] rounded-[50%] border border-[rgba(242,240,233,0.18)] [transform:translate(-50%,-50%)_rotate(32deg)_rotateX(67deg)]" />
          <div className="absolute right-[8%] bottom-[7%] flex w-[140px] justify-between font-mono text-[8px] tracking-[0.08em] text-[#85887e] max-[760px]:right-[1%] max-[760px]:bottom-[2%]">
            <span>FIG. 01</span><span>FORM / FEEL</span>
          </div>
          <span className="absolute top-[23%] right-[20%] text-[19px] text-acid">✳</span>
          <span className="absolute bottom-[24%] left-[15%] text-[12px] text-[#aeb0a6]">✳</span>
        </div>

        <div className="col-span-full flex items-center gap-4 self-end font-mono text-[9px] tracking-[0.04em] text-[#8b8d84] uppercase max-[760px]:gap-[10px] max-[760px]:text-[8px]">
          <span>{content.heroScrollText}</span>
          <span className="h-px w-[50px] bg-acid max-[760px]:w-7" />
          <span className="ml-auto max-[420px]:max-w-[125px] max-[420px]:text-right">{content.heroFootnote}</span>
        </div>
      </section>

      <section className={styles.workSection} id="work" aria-labelledby="work-title">
        <div className="mb-[45px] flex items-end justify-between max-[760px]:mb-[30px] max-[760px]:flex-col max-[760px]:items-start max-[760px]:gap-[15px]">
          <div>
            <p className={pageStyles.eyebrow}>{content.workEyebrow}</p>
            <h2 className={pageStyles.workTitle}>
              {content.workTitle} <span className="font-normal text-acid italic">{content.workAccent}</span>
            </h2>
          </div>
          <p className="m-0 mb-[3px] text-[11px] leading-[1.8] text-[#a4a59e] max-[760px]:text-[10px]">
            {content.workDescription.split("\n").map((line, index) => (
              <span key={`${line}-${index}`}>{index > 0 && <br />}{line}</span>
            ))}
          </p>
        </div>

        <div className="relative" aria-roledescription="carousel" aria-label="Selected projects">
          <div className={pageStyles.carouselFrame}>
            {content.projects.length === 0 && (
              <p className="absolute inset-0 grid place-items-center font-mono text-xs uppercase tracking-[0.14em] text-[#92948c]">
                New work coming soon
              </p>
            )}
            {content.projects.map((project, index) => {
              const position = getPosition(index);
              const isActive = index === activeProjectIndex;
              const projectNumber = String(index + 1).padStart(2, "0");
              return (
                <article
                  className={`${styles.carouselItem} ${positionStyles[position]}`}
                  key={project.id}
                  aria-hidden={!isActive}
                  aria-label={`${project.name}, ${project.category}`}
                >
                  <div className={`${styles.projectArt} ${artworkStyles[project.art]}`}>
                    <div className={styles.artOverlay} />
                    <span className="absolute top-[21px] left-[22px] z-[3] font-mono text-[9px] tracking-[0.09em] text-[rgba(20,23,17,0.62)] uppercase max-[420px]:top-[15px] max-[420px]:left-[15px]">F—{projectNumber}</span>
                    <div className={styles.artStage}>
                      <div className={styles.artObject}>
                        <span className={styles.artObjectFrame} />
                        <div className={styles.artDetail} />
                      </div>
                      <div className={styles.artShadow} />
                      <div className={styles.artOrbit} />
                    </div>
                    <span className={`${styles.artCaption} max-[420px]:right-[15px] max-[420px]:bottom-[15px] max-[420px]:text-[7px]`}>{content.workArtCaption}</span>
                  </div>
                  <div className="flex items-center justify-between px-px pt-[17px]">
                    <div>
                      <h3 className="mt-0 mb-1 text-[14px] font-semibold tracking-[-0.03em]">{project.name}</h3>
                      <p className="m-0 font-mono text-[9px] text-[#92948c]">{project.category}</p>
                    </div>
                    <span className="font-mono text-[9px] text-[#92948c]">{projectNumber} / {String(content.projects.length).padStart(2, "0")}</span>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mx-auto mt-[27px] flex w-[min(62%,760px)] items-center justify-between max-[760px]:mt-[22px] max-[760px]:w-full">
            <div className={pageStyles.progressLabel} aria-label={`Project ${content.projects.length ? activeProjectIndex + 1 : 0} of ${content.projects.length}`}>
              <span className="text-acid">{String(content.projects.length ? activeProjectIndex + 1 : 0).padStart(2, "0")}</span>
              <span className="h-px w-[100px] bg-line">
                <span className="block h-full bg-acid transition-[width] duration-300 motion-reduce:transition-none" style={{ width: `${content.projects.length ? ((activeProjectIndex + 1) / content.projects.length) * 100 : 0}%` }} />
              </span>
              <span>{String(content.projects.length).padStart(2, "0")}</span>
            </div>
            <div className="flex gap-2">
              <button
                aria-label="Previous project"
                className={styles.carouselControl}
                disabled={content.projects.length < 2}
                onClick={() => moveCarousel(-1)}
                type="button"
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                aria-label="Next project"
                className={styles.carouselControl}
                disabled={content.projects.length < 2}
                onClick={() => moveCarousel(1)}
                type="button"
              >
                <ArrowIcon direction="right" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.studioSection} id="about">
        <p className={pageStyles.eyebrow}>{content.studioEyebrow}</p>
        <p className="mt-[25px] mb-0 max-w-[900px] text-[clamp(32px,5.3vw,70px)] font-medium leading-[1.15] tracking-[-0.07em]">
          {content.studioTextLead} <span className="text-[#85877e]">{content.studioTextMuted}</span>
        </p>
        <a className={pageStyles.ctaLink} href={`mailto:${content.contactEmail}`}>
          {content.studioCta} <span className="text-acid" aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className={styles.footer}>
        <a className={pageStyles.footerBrand} href="#home">
          <span className="inline-flex h-6 w-[25px] items-center gap-0.5 [perspective:80px]" aria-hidden="true">
            <i className="block h-[18px] w-[7px] -skew-y-[28deg] -rotate-y-[25deg] bg-acid [box-shadow:2px_2px_0_rgba(209,241,106,0.2)]" />
            <i className="block h-[23px] w-[7px] skew-y-[28deg] rotate-y-[25deg] bg-acid [box-shadow:2px_2px_0_rgba(209,241,106,0.2)]" />
            <i className="block h-[14px] w-[7px] -skew-y-[28deg] -rotate-y-[25deg] bg-acid [box-shadow:2px_2px_0_rgba(209,241,106,0.2)]" />
          </span>
          <span>{content.brandName}</span>
        </a>
        <span className="max-[420px]:hidden">{content.footerCopyright}</span>
        <a href={`mailto:${content.contactEmail}`}>{content.contactEmail.toUpperCase()} <span className="text-acid" aria-hidden="true">↗</span></a>
      </footer>
    </main>
  );
}
