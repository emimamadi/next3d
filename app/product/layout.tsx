import type { Metadata } from "next";
import Link from "next/link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "NOMA Objects",
  description: "Dimensional objects for everyday rituals.",
};

export default function ProductLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className={`${styles.shell} min-h-screen overflow-hidden`}>
      <header className="mx-auto flex h-24 max-w-[1380px] items-center justify-between px-6 md:px-10">
        <Link href="/product" className="flex items-center gap-3 no-underline">
          <span className="grid size-9 place-items-center rounded-full border border-black/15">
            <span className="size-3 rounded-full bg-[#f1ff67] shadow-[inset_-2px_-2px_4px_rgba(0,0,0,.18)]" />
          </span>
          <span className="text-sm font-extrabold tracking-[0.22em] text-[#171a15]">NOMA</span>
        </Link>
        <nav className="flex items-center gap-5 text-xs text-[#575b51]" aria-label="Product navigation">
          <Link href="/product" className="hover:text-black">Collection</Link>
          <Link href="/product/cart" className="rounded-full border border-black/15 bg-white/40 px-4 py-2.5 font-semibold text-[#171a15] hover:border-black/30">
            Cart
          </Link>
        </nav>
      </header>
      {children}
    </main>
  );
}
