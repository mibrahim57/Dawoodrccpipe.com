"use client";

import { useId, useMemo, useState } from "react";
import {
  CONSULTANT_NOTE,
  SELECTOR_APPLICATIONS,
  SIZES,
  buildRecommendation,
  getSelectorApplication,
  getSize,
  recommendClass,
  whatsappUrl
} from "../data/pipes";
import { DataSheetLine } from "./DataSheetBox";
import { WhatsAppIcon } from "./Icons";

function Chip({
  active,
  onClick,
  children
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`min-h-[44px] rounded-lg border px-4 py-2 text-[15px] font-semibold transition-colors ${
        active
          ? "border-gold bg-gold text-white"
          : "border-line bg-white text-[#333] hover:border-gold hover:text-gold-text"
      }`}
    >
      {children}
    </button>
  );
}

/**
 * Quick Pipe Selector. Defaults can be preset (e.g. per class page) so the
 * recommendation starts on a particular class.
 */
export default function PipeSelector({
  defaultApplication = "culvert",
  defaultSize = 24
}: {
  defaultApplication?: string;
  defaultSize?: number;
}) {
  const [appId, setAppId] = useState(defaultApplication);
  const [inches, setInches] = useState(defaultSize);
  const appLabelId = useId();
  const sizeLabelId = useId();

  const rec = useMemo(() => {
    const size = getSize(inches) ?? SIZES[0];
    return buildRecommendation(recommendClass(appId, size.in), size);
  }, [appId, inches]);

  const appLabel = getSelectorApplication(appId)?.label ?? "";
  const message = `Assalam o Alaikum, I need a quotation for ${inches}" ASTM C-76 Class ${rec.classId} RCC pipes for ${appLabel}. Quantity: `;

  const specs = [
    { k: "Wall", v: rec.wall }, // "Type B" / "Type C" (no thickness)
    { k: "D-Load", v: rec.dLoad },
    { k: "Method", v: rec.method },
    { k: "Joint", v: rec.joint }
  ];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] lg:gap-12">
      <div>
        <p id={appLabelId} className="mb-3 text-sm font-bold uppercase tracking-[0.14em] text-ink">
          1. Application
        </p>
        <div role="group" aria-labelledby={appLabelId} className="flex flex-wrap gap-2.5">
          {SELECTOR_APPLICATIONS.map((a) => (
            <Chip key={a.id} active={a.id === appId} onClick={() => setAppId(a.id)}>
              {a.label}
            </Chip>
          ))}
        </div>

        <p id={sizeLabelId} className="mb-3 mt-8 text-sm font-bold uppercase tracking-[0.14em] text-ink">
          2. Diameter
        </p>
        <div role="group" aria-labelledby={sizeLabelId} className="flex flex-wrap gap-2.5">
          {SIZES.map((s) => (
            <Chip key={s.in} active={s.in === inches} onClick={() => setInches(s.in)}>
              {s.in}&quot;
            </Chip>
          ))}
        </div>
      </div>

      <div
        className="overflow-hidden rounded-2xl border border-line border-t-[3px] border-t-gold bg-alt p-5 sm:p-7"
        aria-live="polite"
      >
        {/* Re-keyed on change so the result fades in */}
        <div key={`${appId}-${inches}`} className="animate-fade-in-fast">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted">Recommended</p>
          <p className="mt-1 font-sans text-2xl font-bold text-gold-text sm:text-[1.75rem]">{rec.className}</p>
          <dl className="mt-5 grid grid-cols-2 overflow-hidden rounded-xl border border-line bg-white">
            {specs.map((s, i) => (
              <div
                key={s.k}
                className={`border-line px-4 py-3 ${i % 2 === 0 ? "border-r" : ""} ${i < 2 ? "border-b" : ""}`}
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">{s.k}</dt>
                <dd className="mt-0.5 text-[14px] font-bold leading-snug text-ink">{s.v}</dd>
              </div>
            ))}
            <div className="col-span-2 flex items-center justify-between border-t border-line px-4 py-2.5">
              <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">Length</dt>
              <dd className="text-[14px] font-bold text-ink">{rec.lengthFt} ft</dd>
            </div>
          </dl>
        </div>
        <a
          href={whatsappUrl(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp mt-5 w-full text-[15px] sm:text-base"
        >
          <WhatsAppIcon size={20} />
          Get Quote for {inches}&quot; Class {rec.classId} on WhatsApp
        </a>
        <p className="mt-3 text-center text-[13px] text-muted">{CONSULTANT_NOTE}</p>
        <DataSheetLine />
      </div>
    </div>
  );
}
