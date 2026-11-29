"use client";

import { useEffect, useState } from "react";
import { NAV_ITEMS } from "../data/site";
import { Icon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${
        scrolled || open ? "shadow-[0_2px_12px_rgba(0,0,0,.06)]" : ""
      }`}
    >
      <div className="wrap flex h-[76px] items-center justify-between gap-4 lg:h-24">
        <a href="#top" className="flex shrink-0 items-center gap-3" aria-label="Dawood RCC Pipe, back to top">
          <img
            src="/images/logo-icon-160.png"
            alt=""
            width={160}
            height={160}
            className="h-12 w-12 shrink-0 object-contain lg:h-16 lg:w-16"
          />
          <span>
            <span className="block whitespace-nowrap font-serif text-[1.35rem] font-bold leading-none text-ink lg:text-[1.75rem]">
              Dawood RCC Pipe
            </span>
            <span className="mt-1 block whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.2em] text-[#444] lg:text-xs lg:tracking-[0.25em]">
              Est. 1967 · Karachi, Pakistan
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-7 xl:gap-9">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="whitespace-nowrap text-[16px] font-semibold text-ink transition-colors hover:text-gold-hover"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a href="#quote" className="btn btn-gold hidden whitespace-nowrap sm:inline-flex">
            Get a Quote
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md text-ink hover:bg-sand xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "x" : "menu"} size={26} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-line bg-white xl:hidden"
      >
        <nav aria-label="Mobile" className="wrap py-3">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-line/70 py-3.5 text-lg font-semibold text-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#quote" onClick={() => setOpen(false)} className="btn btn-gold mt-4 w-full">
            Get a Quote
          </a>
        </nav>
      </div>
    </header>
  );
}
