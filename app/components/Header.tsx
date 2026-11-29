"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { NAV_ITEMS } from "../data/site";
import { Icon } from "./Icons";

const strip = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

function isActive(pathname: string, href: string): boolean {
  const path = strip(pathname);
  const target = strip(href.split("#")[0]);
  return target === "/" ? path === "/" : path === target || path.startsWith(`${target}/`);
}

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const dropdownRef = useRef<HTMLLIElement>(null);
  const [lastPath, setLastPath] = useState(pathname);

  // Close menus when the route changes (adjusting state during render, per React docs).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
    setDropdown(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setDropdown(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setDropdown(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const linkClass = (active: boolean) =>
    `whitespace-nowrap text-[16px] font-semibold transition-colors hover:text-gold-hover ${
      active ? "text-gold-text underline decoration-gold decoration-2 underline-offset-[10px]" : "text-ink"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${
        scrolled || open ? "shadow-[0_2px_12px_rgba(0,0,0,.06)]" : ""
      }`}
    >
      <div className="wrap flex h-[76px] items-center justify-between gap-4 lg:h-24">
        <Link href="/" className="flex shrink-0 items-center gap-3" aria-label="Dawood RCC Pipe, home">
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
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-6 2xl:gap-8">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              if (!item.children) {
                return (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                      {item.label}
                    </Link>
                  </li>
                );
              }
              return (
                <li
                  key={item.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdown(true)}
                  onMouseLeave={() => setDropdown(false)}
                >
                  <span className="flex items-center gap-1">
                    <Link href={item.href} aria-current={active ? "page" : undefined} className={linkClass(active)}>
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={dropdown}
                      aria-controls="products-menu"
                      aria-label={`${item.label} menu`}
                      // Mouse clicks open (hover already may have); keyboard (detail 0) toggles.
                      onClick={(e) => setDropdown((v) => (e.detail === 0 ? !v : true))}
                      className="flex h-8 w-6 items-center justify-center rounded text-ink hover:text-gold-hover"
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        aria-hidden="true"
                        className={`transition-transform ${dropdown ? "rotate-180" : ""}`}
                      >
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </span>
                  {/* pt-3 bridges the gap so the menu stays open while the pointer moves down */}
                  <div className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${dropdown ? "" : "hidden"}`}>
                    <ul
                      id="products-menu"
                      className="w-56 overflow-hidden rounded-xl border border-line bg-white py-2 shadow-[0_18px_40px_rgba(60,40,10,.14)]"
                    >
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={() => setDropdown(false)}
                            className={`block px-4 py-2.5 text-[15px] font-semibold hover:bg-cream hover:text-gold-hover ${
                              isActive(pathname, c.href) && !c.href.includes("#") ? "text-gold-text" : "text-ink"
                            }`}
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link href="/contact/" className="btn btn-gold hidden whitespace-nowrap sm:inline-flex">
            Get a Quote
          </Link>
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

      <div id="mobile-menu" hidden={!open} className="max-h-[calc(100svh-76px)] overflow-y-auto border-t border-line bg-white xl:hidden">
        <nav aria-label="Mobile" className="wrap py-3">
          <ul className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="border-b border-line/70">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={`block py-3.5 text-lg font-semibold ${active ? "text-gold-text" : "text-ink"}`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="-mt-1 mb-2 grid grid-cols-2 gap-x-4 pl-3">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={() => setOpen(false)}
                            className="block py-2 text-[15px] font-medium text-muted hover:text-gold-hover"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
            <li className="border-b border-line/70">
              <Link href="/#pipe-selector" onClick={() => setOpen(false)} className="block py-3.5 text-lg font-semibold text-ink">
                Pipe Selector
              </Link>
            </li>
          </ul>
          <Link href="/contact/" onClick={() => setOpen(false)} className="btn btn-gold mt-4 w-full">
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
