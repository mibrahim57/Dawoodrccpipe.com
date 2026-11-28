import { YearsSinceFounded } from "./DynamicYear";
import { Icon } from "./Icons";

const features = [
  { icon: "shield", title: "ASTM C-76 Class II–IV", text: "Wall B and Wall C pipes made to specification" },
  { icon: "cog", title: "Rocla & Spun Pipe Production", text: "Roller suspension and centrifugal spinning" },
  { icon: "truck", title: "Delivery Across Pakistan", text: "Ex-factory supply from Karachi, phased for big projects" }
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow">Our Story · Est. 1967, Karachi</p>
          <h2 id="about-title" className="section-title">
            Pakistan&apos;s Trusted <em className="italic text-gold">RCC Pipe</em> Manufacturer
          </h2>
          <p className="lead">
            Founded in Karachi in 1967, Dawood RCC Pipe has manufactured reinforced cement concrete pipes for
            drainage, sewerage, culverts and infrastructure projects across Pakistan for over{" "}
            <YearsSinceFounded /> years.
          </p>
          <ul className="mt-8 grid gap-4">
            {features.map((f) => (
              <li key={f.title} className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[10px] border border-gold-edge bg-gold-tint text-gold-text">
                  <Icon name={f.icon} size={22} />
                </span>
                <span>
                  <span className="block text-[17px] font-bold text-ink">{f.title}</span>
                  <span className="block text-[15px] text-muted">{f.text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="overflow-hidden rounded-2xl border border-line shadow-card">
          <picture>
            <source media="(max-width: 767px)" srcSet="/images/factory/stock-yard-sm.jpg" width={1000} height={509} />
            <img
              src="/images/factory/stock-yard.jpg"
              alt="Finished RCC pipes stacked in rows at the Dawood RCC Pipe yard, ready for dispatch"
              width={2000}
              height={1018}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] h-auto w-full object-cover"
            />
          </picture>
        </div>
      </div>
    </section>
  );
}
