"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icons";

interface Photo {
  file: string;
  title: string;
  subtitle: string;
  alt: string;
  w: number;
  h: number;
  smW: number;
  smH: number;
  position?: string;
}

const photos: Photo[] = [
  {
    file: "pipe-production",
    title: "Pipe Production",
    subtitle: "Moulds, gantry and production yard",
    alt: "Workers casting RCC pipes with steel moulds and a gantry at the Dawood RCC Pipe production yard in Karachi",
    w: 2000, h: 1301, smW: 1000, smH: 651
  },
  {
    file: "steel-cages",
    title: "Steel Cages",
    subtitle: "Reinforcement before casting",
    alt: "Circular steel reinforcement cages for RCC pipes waiting to be cast",
    w: 2000, h: 1323, smW: 1000, smH: 662
  },
  {
    file: "curing",
    title: "Curing",
    subtitle: "Wet hessian water curing",
    alt: "Freshly cast RCC pipes covered with wet hessian cloth for water curing",
    w: 2000, h: 1344, smW: 1000, smH: 672
  },
  {
    file: "stock-yard",
    title: "Stock Yard",
    subtitle: "Ready pipes for dispatch",
    alt: "Rows of finished RCC pipes in the stock yard ready for dispatch",
    w: 2000, h: 1018, smW: 1000, smH: 509
  },
  {
    file: "on-site-trench",
    title: "On Site",
    subtitle: "Pipes laid in trench",
    alt: "RCC pipe laid in an excavated trench on a drainage project site",
    w: 1347, h: 2000, smW: 673, smH: 1000,
    position: "center 60%"
  }
];

export default function FactoryGallery() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState<Photo | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (active && !dialog.open) dialog.showModal();
    if (!active && dialog.open) dialog.close();
  }, [active]);

  function openPhoto(p: Photo, el: HTMLButtonElement) {
    triggerRef.current = el;
    setActive(p);
  }

  function handleClose() {
    setActive(null);
    triggerRef.current?.focus();
  }

  return (
    <>
      <ul className="mt-2 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-[2fr_1fr_1fr] lg:grid-rows-[240px_240px]">
        {photos.map((p, i) => (
          <li
            key={p.file}
            className={
              i === 0
                ? "col-span-2 aspect-[16/10] lg:col-span-1 lg:row-span-2 lg:aspect-auto"
                : "aspect-[4/3] lg:aspect-auto"
            }
          >
            <button
              type="button"
              onClick={(e) => openPhoto(p, e.currentTarget)}
              className="group relative block h-full w-full overflow-hidden rounded-[14px] bg-[#DDD] text-left"
              aria-label={`Open photo: ${p.title}, ${p.subtitle}`}
            >
              <picture>
                <source media="(max-width: 1023px)" srcSet={`/images/factory/${p.file}-sm.jpg`} width={p.smW} height={p.smH} />
                <img
                  src={`/images/factory/${p.file}${i === 0 ? "" : "-sm"}.jpg`}
                  alt={p.alt}
                  width={i === 0 ? p.w : p.smW}
                  height={i === 0 ? p.h : p.smH}
                  loading="lazy"
                  decoding="async"
                  style={p.position ? { objectPosition: p.position } : undefined}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </picture>
              <span className="absolute bottom-2.5 left-2.5 right-2.5 rounded-lg bg-white/95 px-3 py-2 sm:bottom-3.5 sm:left-3.5 sm:right-auto sm:px-3.5">
                <span className="block text-[13px] font-bold text-[#222] sm:text-sm">{p.title}</span>
                <span className="block text-[11px] text-[#666] sm:text-xs">{p.subtitle}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={handleClose}
        onClick={(e) => {
          if (e.target === e.currentTarget) handleClose();
        }}
        aria-label={active ? `${active.title} photo` : "Photo"}
        className="m-auto max-h-[92vh] w-[min(1100px,94vw)] overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        {active && (
          <figure className="relative">
            <button
              type="button"
              onClick={handleClose}
              autoFocus
              aria-label="Close photo"
              className="absolute -top-12 right-0 flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink shadow hover:bg-sand"
            >
              <Icon name="x" size={22} />
            </button>
            <img
              src={`/images/factory/${active.file}.jpg`}
              alt={active.alt}
              width={active.w}
              height={active.h}
              className="mx-auto max-h-[80vh] w-auto rounded-xl object-contain"
            />
            <figcaption className="mt-3 text-center text-sm text-white">
              <b>{active.title}</b> · {active.subtitle}
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
