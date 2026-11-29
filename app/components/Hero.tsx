import PipeSelector from "./PipeSelector";
import { YearsSinceFounded } from "./DynamicYear";

const chips = [
  <>
    <b className="font-bold text-gold-text">ASTM</b> C-76
  </>,
  <>Class II – IV</>,
  <>12&quot; – 48&quot;</>,
  <>Since 1967</>
];

export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden bg-sand">
      <picture>
        <source media="(max-width: 767px)" srcSet="/images/factory/hero-yard-sm.jpg" width={1000} height={445} />
        <img
          src="/images/factory/hero-yard.jpg"
          alt="Rows of RCC pipes in the Dawood RCC Pipe stock yard, Karachi"
          width={2000}
          height={889}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-x-0 top-0 h-[560px] w-full object-cover object-center [mask-image:linear-gradient(180deg,#000_65%,transparent)] md:inset-0 md:h-full md:[mask-image:none]"
        />
      </picture>
      {/* <768px: photo in the top part under a light vertical wash. 768–1023px: vertical wash. ≥1024px: left-to-right gradient. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,247,241,.75)_0%,rgba(250,247,241,.9)_22%,rgba(250,247,241,.97)_100%)] md:bg-[linear-gradient(180deg,rgba(250,247,241,.95)_0%,rgba(250,247,241,.9)_55%,rgba(250,247,241,.82)_100%)] lg:bg-[linear-gradient(90deg,rgba(250,247,241,.97)_0%,rgba(250,247,241,.92)_42%,rgba(250,247,241,.35)_75%,rgba(250,247,241,.15)_100%)]"
      />

      <div className="wrap relative grid gap-10 pb-12 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:pb-20 lg:pt-20">
        <div>
          <p className="inline-block rounded-full border border-gold bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-text sm:text-[13px] sm:tracking-[0.2em]">
            ASTM C-76 RCC Pipe Manufacturer · Since 1967
          </p>
          <h1
            id="hero-title"
            className="mt-6 font-serif text-[3rem] font-bold leading-[0.98] text-ink sm:text-[4.25rem] xl:text-[5.25rem]"
          >
            Engineering
            <br />
            Pakistan&apos;s
            <br />
            <em className="font-semibold italic text-gold">Infrastructure</em>
          </h1>
          <p className="mt-6 max-w-[620px] text-[17px] leading-relaxed text-[#4A4A4A] sm:text-xl sm:leading-[1.65]">
            Since 1967, manufacturing ASTM C-76 Class II, III &amp; IV RCC pipes from 12&quot; to 48&quot; for
            storm water drainage, sewerage, road culverts and cable ducts across Pakistan.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5" aria-label="Key facts">
            {chips.map((c, i) => (
              <li
                key={i}
                className="rounded border border-[#D9D1C1] bg-white/80 px-3.5 py-2 text-sm font-semibold text-[#333]"
              >
                {c}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <a href="#products" className="btn btn-gold px-8">
              Explore Products <span aria-hidden="true">→</span>
            </a>
            <a href="#quote" className="btn btn-outline px-8">
              Request a Quote
            </a>
          </div>
        </div>

        <PipeSelector />
      </div>

      <div className="relative border-t border-[#E6DECE] bg-white/90">
        <dl className="wrap grid grid-cols-1 divide-y divide-[#E6DECE] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="py-5 sm:py-6 sm:pr-6">
            <dt className="sr-only">Years of manufacturing</dt>
            <dd className="font-sans text-4xl font-bold text-gold-hover lg:text-[2.75rem]">
              <YearsSinceFounded />+
            </dd>
            <dd className="mt-0.5 text-[15px] font-semibold text-[#222]">Years of Manufacturing</dd>
            <dd className="text-[13px] text-[#777]">Est. 1967, Karachi</dd>
          </div>
          <div className="py-5 sm:px-6 sm:py-6 lg:px-10">
            <dt className="sr-only">Pipe classes</dt>
            <dd className="font-sans text-4xl font-bold text-gold-hover lg:text-[2.75rem]">Class II–IV</dd>
            <dd className="mt-0.5 text-[15px] font-semibold text-[#222]">ASTM C-76 Pipe Classes</dd>
            <dd className="text-[13px] text-[#777]">Wall B &amp; Wall C</dd>
          </div>
          <div className="py-5 sm:py-6 sm:pl-6 lg:pl-10">
            <dt className="sr-only">Diameter range</dt>
            <dd className="font-sans text-4xl font-bold text-gold-hover lg:text-[2.75rem]">12&quot;–48&quot;</dd>
            <dd className="mt-0.5 text-[15px] font-semibold text-[#222]">Diameter Range</dd>
            <dd className="text-[13px] text-[#777]">300 mm – 1200 mm</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
