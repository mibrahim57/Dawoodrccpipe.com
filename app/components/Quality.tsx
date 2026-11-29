import FactoryGallery from "./FactoryGallery";
import { Icon } from "./Icons";

const cards = [
  {
    title: "Load Testing",
    text: "Three-edge bearing (D-load) test for each class, Class II 1000/1500, III 1350/2000, IV 2000/3000."
  },
  {
    title: "Steel Reinforcement",
    text: 'Circular steel cages to ASTM C-76 steel area, rings at 4" max spacing. Details per size on request.'
  },
  {
    title: "Concrete Strength",
    text: "OPC cement concrete, cylinder/cube compressive tests, absorption tested to ASTM C-497."
  },
  {
    title: "Test Certificates",
    text: "Load and strength test reports issued for your project. Third-party lab testing arranged on request."
  },
  {
    title: "Factory Inspection",
    text: "Clients and consultants welcome to visit and inspect production before dispatch."
  }
];

/** Numbered quality cards; `limit` shows only the first N (home page preview). */
export function QualityCards({ limit }: { limit?: number }) {
  const shown = limit ? cards.slice(0, limit) : cards;
  return (
    <ol className={`grid gap-4 sm:grid-cols-2 ${limit === 3 ? "lg:grid-cols-3" : "lg:grid-cols-5"}`}>
      {shown.map((c, i) => (
        <li key={c.title} className="rounded-xl border border-line bg-white p-6 shadow-card">
          <span className="text-[13px] font-bold tracking-[0.16em] text-gold-text">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mb-2.5 mt-3 font-sans text-lg font-bold text-ink">{c.title}</h3>
          <p className="text-[14.5px] leading-relaxed text-muted">{c.text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function Quality() {
  return (
    <section id="quality" aria-labelledby="quality-title" className="bg-sand py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <p className="eyebrow">Quality &amp; Testing</p>
        <h2 id="quality-title" className="section-title">
          What Every Client Asks Us
        </h2>
        <p className="lead">
          Load tests, steel details, concrete strength and certificates, answered upfront for engineers and
          consultants.
        </p>

        <div className="my-8 flex flex-col gap-1 rounded-[10px] border border-[#E6D3A8] bg-white px-5 py-4 sm:flex-row sm:items-center sm:gap-4 sm:px-7 sm:py-5">
          <span className="flex items-center gap-3">
            <Icon name="check" size={26} className="shrink-0 text-gold-text" />
            <b className="text-lg font-bold text-ink sm:text-xl">Manufactured &amp; Tested to ASTM C-76</b>
          </span>
          <span className="pl-[38px] text-[15px] text-[#666] sm:pl-0">
            <span className="hidden sm:inline">· </span>American standard for reinforced concrete culvert, storm
            drain and sewer pipe
          </span>
        </div>

        <QualityCards />

        <h3 className="sub-heading">Inside Our Factory</h3>
        <FactoryGallery />
      </div>
    </section>
  );
}
