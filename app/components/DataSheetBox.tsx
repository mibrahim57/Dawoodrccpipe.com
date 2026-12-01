import Link from "next/link";
import { dataSheetUrl } from "../data/pipes";
import { Icon, WhatsAppIcon } from "./Icons";

/**
 * "Technical Data Sheet on Request": replaces the public size & wall-thickness chart.
 * Detailed dimensions are shared with clients and consultants, not published on the site.
 */
export default function DataSheetBox({ id }: { id?: string }) {
  return (
    <div
      id={id}
      className="scroll-mt-24 flex flex-col gap-4 rounded-xl border border-line border-l-[3px] border-l-gold bg-white p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-gold-edge bg-gold-tint text-gold-text">
        <Icon name="fileText" size={24} />
      </span>
      <div className="flex-1">
        <h3 className="font-sans text-lg font-bold text-ink">Need full technical specifications?</h3>
        <p className="mt-1 text-[15px] leading-relaxed text-muted">
          Wall thickness, steel reinforcement and detailed dimensions are shared with clients and consultants on
          request.
        </p>
        <div className="mt-4 flex flex-col items-start gap-2">
          <a href={dataSheetUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp px-5">
            <WhatsAppIcon size={20} /> Request Data Sheet on WhatsApp
          </a>
          <Link href="/contact/" className="text-[14px] font-semibold text-gold-text underline underline-offset-4 hover:text-gold-hover">
            or request via the contact form
          </Link>
        </div>
      </div>
    </div>
  );
}

/** One-line version for the Pipe Selector result card. */
export function DataSheetLine() {
  return (
    <p className="mt-3 text-center text-[13px] text-muted">
      Wall thickness &amp; steel details:{" "}
      <a
        href={dataSheetUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-gold-text underline underline-offset-2 hover:text-gold-hover"
      >
        request the data sheet
      </a>
    </p>
  );
}
