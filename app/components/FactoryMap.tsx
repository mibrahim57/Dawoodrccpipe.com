import { COMPANY } from "../data/pipes";
import { Icon } from "./Icons";

/**
 * Kathore factory location: Google Maps embed (no API key) with a place-style info card.
 * ≥768px: card overlays the map's top-left corner. <768px: card sits below the map, full width.
 */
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

        <div className="relative mt-8 overflow-hidden rounded-2xl border border-line bg-sand">
          <iframe
            src={COMPANY.mapEmbedUrl}
            title="Dawood RCC Pipe – Kathore, Super Highway, Karachi"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className={`block w-full border-0 ${height}`}
          />

          <div className="border-t border-line bg-white p-[18px] md:absolute md:left-4 md:top-4 md:max-w-[340px] md:rounded-xl md:border-0 md:shadow-[0_10px_30px_rgba(0,0,0,.16)]">
            <p className="font-serif text-[20px] font-bold leading-tight text-ink">Dawood RCC Pipe</p>
            <p className="mt-1.5 text-[14.5px] leading-snug text-[#444]">Kathore, Super Highway (M-9), Karachi, Pakistan</p>
            <p className="mt-1 text-[12.5px] font-semibold text-muted">RCC Pipe Factory · Since 1967</p>
            {/* data-keep-clear: the floating WhatsApp/robot row fades out while it would cover these buttons */}
            <div data-keep-clear className="mt-4 flex items-center gap-2.5">
              <a
                href={COMPANY.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-gold px-4 py-2 text-[14px] font-bold text-white transition-colors hover:bg-gold-hover"
              >
                <Icon name="externalLink" size={16} strokeWidth={2.2} />
                Open in Maps
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={COMPANY.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Directions to Dawood RCC Pipe (opens Google Maps in a new tab)"
                title="Directions"
                className="inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-gold text-gold-text transition-colors hover:bg-gold-tint"
              >
                <Icon name="navigation" size={18} strokeWidth={2.2} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
