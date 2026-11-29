import Link from "next/link";
import { QUOTE_HREF } from "../data/site";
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
    // Hero + stats bar together fill the first screen on desktop (header is 96px).
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex flex-col overflow-hidden bg-sand lg:min-h-[calc(100svh-96px)]"
    >
      {/* Photo area: ends exactly at the stats bar so the bottom fade blends into it. */}
      <div className="relative flex flex-1 items-center">
        <picture>
          <source media="(max-width: 767px)" srcSet="/images/factory/hero-yard-sm.jpg" width={1200} height={370} />
          {/* object-fit: cover = background-size: cover. Position: center top on mobile, right center on desktop. */}
          <img
            src="/images/factory/hero-yard.jpg"
            alt="Rows of RCC pipes in the Dawood RCC Pipe stock yard, Karachi"
            width={3064}
            height={946}
            fetchPriority="high"
            decoding="async"
            className="absolute inset-x-0 top-0 h-[560px] w-full object-cover object-[center_top] [mask-image:linear-gradient(180deg,#000_65%,transparent)] md:inset-0 md:h-full md:object-[right_center] md:[mask-image:none]"
          />
        </picture>
        {/* <768px: photo in the top part under a light vertical wash. 768–1023px: vertical wash. ≥1024px: left-to-right gradient, photo strong on the right. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(250,247,241,.75)_0%,rgba(250,247,241,.9)_22%,rgba(250,247,241,.97)_100%)] md:bg-[linear-gradient(180deg,rgba(250,247,241,.95)_0%,rgba(250,247,241,.9)_55%,rgba(250,247,241,.82)_100%)] lg:bg-[linear-gradient(90deg,rgba(250,247,241,.97)_0%,rgba(250,247,241,.92)_35%,rgba(250,247,241,.55)_60%,rgba(250,247,241,.08)_100%)]"
        />
        {/* Soft bottom fade into the stats bar */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(180deg,transparent_75%,rgba(250,247,241,.85)_100%)]"
        />
        <div className="wrap relative pb-12 pt-8 sm:pt-14 lg:py-8">
          <div className="max-w-[680px]">
            <p className="inline-block rounded-full border border-gold bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-text sm:text-[13px] sm:tracking-[0.2em]">
              ASTM C-76 RCC Pipe Manufacturer · Since 1967
            </p>
            <h1
              id="hero-title"
              className="mt-5 font-serif text-[3rem] font-bold leading-[0.98] text-ink sm:mt-6 sm:text-[4.25rem] lg:text-[clamp(4.5rem,6vw,6rem)]"
            >
              Engineering
              <br />
              Pakistan&apos;s
              <br />
              <em className="font-semibold italic text-gold">Infrastructure</em>
            </h1>
            <p className="mt-5 max-w-[620px] text-[17px] leading-relaxed text-[#4A4A4A] sm:mt-6 sm:text-xl sm:leading-[1.65]">
              Since 1967, manufacturing ASTM C-76 Class II, III &amp; IV RCC pipes from 12&quot; to 48&quot; for
              storm water drainage, sewerage, road culverts and cable ducts across Pakistan.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2.5 sm:mt-6" aria-label="Key facts">
              {chips.map((c, i) => (
                <li
                  key={i}
                  className="rounded border border-[#D9D1C1] bg-white/80 px-3.5 py-2 text-sm font-semibold text-[#333]"
                >
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <Link href="/products/" className="btn btn-gold px-8">
                Explore Products <span aria-hidden="true">→</span>
              </Link>
              <Link href={QUOTE_HREF} className="btn btn-outline px-8">
                Request a Quote
              </Link>
            </div>
            <a
              href="#pipe-selector"
              className="mt-5 inline-block text-[15px] font-semibold text-gold-text underline decoration-gold/40 underline-offset-4 hover:text-gold-hover hover:decoration-gold"
            >
              Not sure which pipe you need? Find the right pipe <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative border-t border-[#E6DECE] bg-white/90">
        {/* ≥1024px: right padding reserves room for the floating robot + WhatsApp row (≈257px from the viewport
            edge + 12px), minus the space the centred container already leaves; 0 on very wide screens. */}
        <dl className="wrap grid grid-cols-1 divide-y divide-[#E6DECE] sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:pr-[max(0px,calc(269px-max(32px,calc((100vw-1312px)/2+32px))))]">
          <div className="py-5 sm:py-6 sm:pr-6">
            <dt className="sr-only">Years of manufacturing</dt>
            <dd className="whitespace-nowrap font-sans text-4xl font-bold text-gold-hover lg:text-[1.9rem] xl:text-[2.4rem] 2xl:text-[2.75rem]">
              <YearsSinceFounded />+
            </dd>
            <dd className="mt-0.5 text-[15px] font-semibold text-[#222]">Years of Manufacturing</dd>
            <dd className="text-[13px] text-[#777]">Est. 1967, Karachi</dd>
          </div>
          <div className="py-5 sm:px-6 sm:py-6 2xl:px-10">
            <dt className="sr-only">Pipe classes</dt>
            <dd className="whitespace-nowrap font-sans text-4xl font-bold text-gold-hover lg:text-[1.9rem] xl:text-[2.4rem] 2xl:text-[2.75rem]">Class II–IV</dd>
            <dd className="mt-0.5 text-[15px] font-semibold text-[#222]">ASTM C-76 Pipe Classes</dd>
            <dd className="text-[13px] text-[#777]">Wall B &amp; Wall C</dd>
          </div>
          <div className="py-5 sm:py-6 sm:pl-6 2xl:pl-10">
            <dt className="sr-only">Diameter range</dt>
            <dd className="whitespace-nowrap font-sans text-4xl font-bold text-gold-hover lg:text-[1.9rem] xl:text-[2.4rem] 2xl:text-[2.75rem]">12&quot;–48&quot;</dd>
            <dd className="mt-0.5 text-[15px] font-semibold text-[#222]">Diameter Range</dd>
            <dd className="text-[13px] text-[#777]">300 mm – 1200 mm</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
