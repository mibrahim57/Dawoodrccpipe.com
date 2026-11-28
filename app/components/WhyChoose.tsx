import type { ReactNode } from "react";
import { YearsSinceFounded } from "./DynamicYear";
import { Icon } from "./Icons";

const cards: { icon: string; title: string; text: string; badge: ReactNode }[] = [
  {
    icon: "landmark",
    title: "Since 1967",
    text: "Family-owned RCC pipe manufacturing in Karachi for nearly six decades.",
    badge: (
      <>
        <YearsSinceFounded />+ Years
      </>
    )
  },
  {
    icon: "ruler",
    title: "ASTM C-76 Compliant",
    text: "Class II, III and IV pipes in Wall B and Wall C, made to specification.",
    badge: "Class II – IV"
  },
  {
    icon: "cog",
    title: "Two Manufacturing Methods",
    text: "Rocla roller suspension for Class II/III, centrifugal spinning for Class IV.",
    badge: "Rocla + Spun"
  },
  {
    icon: "flask",
    title: "Load Tested",
    text: "Three-edge bearing tests with reports provided on request for your project.",
    badge: "Test Reports"
  },
  {
    icon: "truck",
    title: "Phased Supply for Big Projects",
    text: "Production scheduled to your site timeline and delivered in phases.",
    badge: "Project-Ready"
  },
  {
    icon: "wallet",
    title: "Factory-Direct Pricing",
    text: "No middlemen. Ex-factory rates with a quick quotation response.",
    badge: "Best Rates"
  }
];

export default function WhyChoose() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <p className="eyebrow">Why Choose Us</p>
        <h2 id="why-title" className="section-title">
          Why Choose Dawood RCC Pipe
        </h2>
        <p className="lead">
          Family-owned since 1967, trusted by contractors, consultants and government bodies across Karachi and
          Pakistan.
        </p>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
          {cards.map((c) => (
            <li key={c.title} className="rounded-2xl border border-[#EFE7D6] bg-cream p-7 lg:p-8">
              <span className="flex h-[52px] w-[52px] items-center justify-center rounded-[10px] border border-gold-edge bg-gold-tint text-gold-text">
                <Icon name={c.icon} size={24} />
              </span>
              <h3 className="mb-2.5 mt-5 font-sans text-[21px] font-bold text-ink">{c.title}</h3>
              <p className="text-[15px] leading-relaxed text-muted">{c.text}</p>
              <span className="mt-5 inline-block rounded-full border border-gold-edge bg-gold-tint px-3.5 py-1.5 text-[13px] font-bold text-gold-text">
                {c.badge}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
