import Link from "next/link";
import { APPLICATIONS, CLASSES, PIPE_LENGTH_FT, classSlug } from "../data/pipes";
import { Icon } from "./Icons";

/** The 6 application cards ("Where Our Pipes Are Used"). */
export function ApplicationsGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[18px]">
      {APPLICATIONS.map((a) => (
        <li key={a.title} className="flex gap-4 rounded-xl border border-line bg-white p-5 sm:p-6">
          <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[10px] border border-gold-edge bg-gold-tint text-gold-text">
            <Icon name={a.icon} size={24} />
          </span>
          <div>
            <h3 className="font-sans text-lg font-bold text-ink">{a.title}</h3>
            <p className="mt-1 text-[14.5px] leading-normal text-muted">{a.text}</p>
            <p className="mt-2.5 flex flex-wrap gap-2">
              <span className="tag-pill">{a.classes}</span>
              <span className="tag-pill">{a.range}</span>
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** The 3 ASTM C-76 class cards, each linking to its class page. */
export function ClassCards() {
  return (
    <div className="grid gap-5 md:grid-cols-3 lg:gap-[22px]">
      {CLASSES.map((c) => {
        const specs = [
          { k: "D-Load", v: c.dLoad },
          { k: "Wall", v: `Type ${c.wall}` },
          { k: "Method", v: c.methodShort },
          { k: "Length", v: `${PIPE_LENGTH_FT} ft` },
          { k: "Sizes", v: '12" – 48"' },
          { k: "Joint", v: "S&S / T&G" }
        ];
        return (
          <article
            key={c.id}
            id={classSlug(c.id)}
            className="flex scroll-mt-24 flex-col overflow-hidden rounded-[14px] border border-line bg-white"
          >
            <div className="border-b-[3px] border-gold bg-[linear-gradient(135deg,#F7F6F4,#E6E4E0)] p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-text">ASTM C-76 · Wall {c.wall}</p>
              <h3 className="mt-1.5 font-serif text-[2.1rem] font-bold leading-none text-ink">{c.name}</h3>
              <p className="mt-3 text-[14.5px] leading-normal text-[#555]">{c.description}</p>
            </div>
            <dl className="grid grid-cols-2">
              {specs.map((s, i) => (
                <div key={s.k} className={`border-[#EEE] px-5 py-4 ${i % 2 === 0 ? "border-r" : ""} ${i >= 2 ? "border-t" : ""}`}>
                  <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-muted">{s.k}</dt>
                  <dd className="mt-0.5 text-[15px] font-bold text-ink">{s.v}</dd>
                </div>
              ))}
            </dl>
            <Link
              href={`/products/${classSlug(c.id)}/`}
              className="mt-auto flex items-center justify-between border-t border-[#EEE] px-5 py-3.5 text-[15px] font-bold text-gold-text hover:bg-page hover:text-gold-hover"
            >
              View {c.name} details <span aria-hidden="true">→</span>
            </Link>
          </article>
        );
      })}
    </div>
  );
}

