"use client";

import { useId, useMemo, useState } from "react";
import {
  SELECTOR_APPLICATIONS,
  SIZES,
  buildRecommendation,
  getSelectorApplication,
  getSize,
  recommendClass,
  whatsappUrl
} from "../data/pipes";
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
      className={`min-h-[44px] rounded-md border px-3.5 py-2 text-[15px] font-semibold transition-colors ${
        active
          ? "border-gold bg-gold text-white"
          : "border-[#DDD5C5] bg-white text-[#333] hover:border-gold hover:text-gold-text"
      }`}
    >
      {children}
    </button>
  );
}

export default function PipeSelector() {
  const [appId, setAppId] = useState("culvert");
  const [inches, setInches] = useState(24);
  const appLabelId = useId();
  const sizeLabelId = useId();

  const rec = useMemo(() => {
    const size = getSize(inches) ?? SIZES[0];
    return buildRecommendation(recommendClass(appId, size.in), size);
  }, [appId, inches]);

  const appLabel = getSelectorApplication(appId)?.label ?? "";
  const message = `Assalam o Alaikum, I need a quotation for ${inches}" ASTM C-76 Class ${rec.classId} RCC pipes for ${appLabel}. Quantity: `;

  const specs = [
    { k: "Wall", v: rec.wall },
    { k: "D-Load", v: rec.dLoad },
    { k: "Method", v: rec.method },
    { k: "Joint", v: rec.joint }
  ];

  return (
    <div className="rounded-2xl border border-[#EADFCA] bg-white/[.97] p-5 shadow-float sm:p-7 lg:p-8">
      <p className="eyebrow">Quick Pipe Selector</p>
      <h2 className="mt-1.5 font-serif text-[1.85rem] font-bold leading-tight text-ink sm:text-[2rem]">
        Find the Right Pipe
      </h2>
      <p className="mt-1 text-sm text-[#666] sm:text-[15px]">
        Choose your application and size, we&apos;ll recommend the ASTM class.
      </p>

      <p id={appLabelId} className="mb-2 mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#777]">
        Application
      </p>
      <div role="group" aria-labelledby={appLabelId} className="flex flex-wrap gap-2">
        {SELECTOR_APPLICATIONS.map((a) => (
          <Chip key={a.id} active={a.id === appId} onClick={() => setAppId(a.id)}>
            {a.label}
          </Chip>
        ))}
      </div>

      <p id={sizeLabelId} className="mb-2 mt-4 text-xs font-bold uppercase tracking-[0.16em] text-[#777]">
        Diameter
      </p>
      <div role="group" aria-labelledby={sizeLabelId} className="flex flex-wrap gap-2">
        {SIZES.map((s) => (
          <Chip key={s.in} active={s.in === inches} onClick={() => setInches(s.in)}>
            {s.in}&quot;
          </Chip>
        ))}
      </div>

      <div className="mt-5 overflow-hidden rounded-xl border border-line bg-cream" aria-live="polite">
        <div className="border-b border-line px-4 py-3.5 sm:px-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#777]">Recommended</p>
          <p className="mt-0.5 font-sans text-xl font-bold text-gold-text sm:text-2xl">{rec.className}</p>
        </div>
        <dl className="grid grid-cols-2 sm:grid-cols-4">
          {specs.map((s, i) => (
            <div
              key={s.k}
              className={`border-line px-4 py-3 sm:px-4 ${i % 2 === 0 ? "border-r" : ""} ${
                i < 2 ? "border-b sm:border-b-0" : ""
              } sm:border-r sm:last:border-r-0`}
            >
              <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#777]">{s.k}</dt>
              <dd className="mt-0.5 text-[14px] font-bold leading-snug text-ink">{s.v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <a
        href={whatsappUrl(message)}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-whatsapp mt-4 w-full text-[15px] sm:text-base"
      >
        <WhatsAppIcon size={20} />
        Get Quote for {inches}&quot; Class {rec.classId} on WhatsApp
      </a>
    </div>
  );
}
