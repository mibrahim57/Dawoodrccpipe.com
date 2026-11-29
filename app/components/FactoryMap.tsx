import { COMPANY } from "../data/pipes";

/** Kathore factory location: Google Maps embed only (no API key), with the section heading. */
export default function FactoryMap({
  heading,
  compact = false,
  id = "factory-map"
}: {
  heading: string;
  /** Home page version: 320px tall at every size. */
  compact?: boolean;
  id?: string;
}) {
  const height = compact ? "h-[320px]" : "h-[320px] md:h-[420px]";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 bg-white py-14 sm:py-16">
      <div className="wrap">
        <p className="eyebrow">Location</p>
        <h2 id={`${id}-title`} className="section-title">
          {heading}
        </h2>
        <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-sand">
          <iframe
            src={COMPANY.mapEmbedUrl}
            title="Dawood RCC Pipe – Kathore, Super Highway, Karachi"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className={`block w-full border-0 ${height}`}
          />
        </div>
      </div>
    </section>
  );
}
