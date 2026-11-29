import Link from "next/link";
import { ClassCards } from "./Products";
import { QualityCards } from "./Quality";

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center gap-2 text-[16px] font-bold text-gold-text underline decoration-gold/40 underline-offset-4 hover:text-gold-hover hover:decoration-gold"
    >
      {children} <span aria-hidden="true">→</span>
    </Link>
  );
}

function PreviewHeader({ eyebrow, title, lead, id }: { eyebrow: string; title: string; lead: string; id: string }) {
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      <p className="lead">{lead}</p>
    </>
  );
}

export function ProductsPreview() {
  return (
    <section aria-labelledby="home-products" className="bg-cream py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <PreviewHeader
          id="home-products"
          eyebrow="Our Products"
          title={'ASTM C-76 RCC Pipes, 12" to 48"'}
          lead="Reinforced cement concrete pipes in Class II, III and IV, manufactured in Karachi for drainage, sewerage, culverts and utility works."
        />
        <div className="mt-10">
          <ClassCards />
        </div>
        <div className="mt-8">
          <MoreLink href="/products/">View all products</MoreLink>
        </div>
      </div>
    </section>
  );
}

export function QualityPreview() {
  return (
    <section aria-labelledby="home-quality" className="bg-sand py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <PreviewHeader
          id="home-quality"
          eyebrow="Quality & Testing"
          title="What Every Client Asks Us"
          lead="Load tests, steel details and concrete strength, answered upfront for engineers and consultants."
        />
        <div className="mt-10">
          <QualityCards limit={3} />
        </div>
        <div className="mt-8">
          <MoreLink href="/quality/">Quality &amp; testing</MoreLink>
        </div>
      </div>
    </section>
  );
}

const factoryPhotos = [
  { file: "pipe-production", title: "Pipe Production", alt: "Workers casting RCC pipes with steel moulds at the Dawood RCC Pipe yard", w: 1000, h: 651 },
  { file: "steel-cages", title: "Steel Cages", alt: "Circular steel reinforcement cages for RCC pipes", w: 1000, h: 662 },
  { file: "curing", title: "Curing", alt: "Freshly cast RCC pipes under wet hessian for water curing", w: 1000, h: 672 },
  { file: "stock-yard", title: "Stock Yard", alt: "Finished RCC pipes stacked in the stock yard ready for dispatch", w: 1000, h: 509 }
];

export function FactoryPreview() {
  return (
    <section aria-labelledby="home-factory" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <PreviewHeader
          id="home-factory"
          eyebrow="Inside Our Factory"
          title="Made in Karachi Since 1967"
          lead="From steel cages to curing and dispatch, every pipe is produced in our own yard on the Super Highway."
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {factoryPhotos.map((p) => (
            <li key={p.file} className="relative aspect-[4/3] overflow-hidden rounded-[14px] bg-[#DDD]">
              <img
                src={`/images/factory/${p.file}-sm.jpg`}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
              <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-white/95 px-3 py-1.5 text-[13px] font-bold text-[#222]">
                {p.title}
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <MoreLink href="/about/">About us</MoreLink>
        </div>
      </div>
    </section>
  );
}
