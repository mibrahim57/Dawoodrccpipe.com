import { COMPANY } from "../data/pipes";

/**
 * Kathore factory location: plain OpenStreetMap embed (no place card; the Google "ll" embed still
 * showed an "Open in Maps" chip) with our own gold pin at the centre of the bounding box.
 *
 * Centre: lat 25.0077205, lon 67.3566338, from OpenStreetMap Nominatim
 * (q="Kathore, Sindh, Pakistan" → "Kathore NB" weighbridge on the M-9 Super Highway, Karachi).
 * Stored in app/data/pipe-data.json → company.mapCenter. Embed bbox = lon ±0.08, lat ±0.05, so the
 * bbox centre (= the pin) is the point above.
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
        <div className={`relative mt-8 overflow-hidden rounded-2xl border border-line bg-sand ${height}`}>
          <iframe
            src={COMPANY.mapEmbedUrl}
            title="Dawood RCC Pipe – Kathore, Super Highway, Karachi"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="block h-full w-full border-0"
          />

          {/* Our marker: tip exactly at the map centre. Decorative, never blocks the map. */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full drop-shadow-[0_4px_6px_rgba(0,0,0,.35)]"
          >
            <path
              d="M12 23s-8-7.2-8-13a8 8 0 0 1 16 0c0 5.8-8 13-8 13Z"
              fill="#C8901E"
              stroke="#A8730F"
              strokeWidth="0.8"
            />
            <circle cx="12" cy="10" r="3.2" fill="#fff" />
          </svg>

          {/* Touch screens: tapping the map opens Google Maps. Hover/fine-pointer devices keep normal
              map dragging and zooming (no overlay). */}
          <a
            href={COMPANY.mapPinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open the Dawood RCC Pipe location in Google Maps (new tab)"
            className="absolute inset-0 hidden [@media(pointer:coarse)]:block"
          />
        </div>
      </div>
    </section>
  );
}
