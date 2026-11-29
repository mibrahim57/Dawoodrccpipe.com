import Link from "next/link";
import About from "../components/About";
import PageHeader from "../components/PageHeader";
import WhyChoose from "../components/WhyChoose";
import { CLASSES, classSlug } from "../data/pipes";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "About Dawood RCC Pipe – Karachi RCC Pipe Manufacturer Since 1967",
  description:
    "Family-owned since 1967, Dawood RCC Pipe manufactures ASTM C-76 RCC pipes in Karachi using Rocla roller suspension and centrifugal spinning, for drainage, sewerage and culvert projects across Pakistan.",
  path: "/about/"
});

const methods = [
  {
    title: "Rocla Roller Suspension",
    classes: CLASSES.filter((c) => c.method.startsWith("Rocla")),
    text: "A steel cage is placed in a mould hung on a spinning roller; concrete is fed in and compacted by the rolling action, giving a dense Wall B pipe. Used for our Class II and Class III pipes."
  },
  {
    title: "Centrifugal Spinning",
    classes: CLASSES.filter((c) => c.method.startsWith("Centrifugal")),
    text: "The mould is spun at high speed so centrifugal force compacts the concrete around the cage, producing the thicker Wall C needed for Class IV heavy-load and deep-burial pipes."
  }
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about/" }
        ]}
        eyebrow="About Us"
        title="Making RCC Pipes in Karachi Since 1967"
        lead="A family-owned manufacturer of ASTM C-76 reinforced cement concrete pipes, supplying contractors, consultants and government bodies across Pakistan."
      />
      <About />
      <section aria-labelledby="methods-title" className="border-y border-line bg-cream py-16 sm:py-20">
        <div className="wrap">
          <p className="eyebrow">How We Make Our Pipes</p>
          <h2 id="methods-title" className="section-title">
            Rocla &amp; Spun Pipe Production
          </h2>
          <p className="lead">Two manufacturing methods, matched to the strength each ASTM C-76 class needs.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {methods.map((m) => (
              <article key={m.title} className="rounded-2xl border border-line border-t-[3px] border-t-gold bg-white p-6 sm:p-7">
                <h3 className="font-sans text-xl font-bold text-ink">{m.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">{m.text}</p>
                <p className="mt-4 flex flex-wrap gap-2">
                  {m.classes.map((c) => (
                    <Link key={c.id} href={`/products/${classSlug(c.id)}/`} className="tag-pill hover:bg-gold-edge">
                      {c.name} · Wall {c.wall}
                    </Link>
                  ))}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <WhyChoose />
    </>
  );
}
