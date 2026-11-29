import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsAppIcon } from "../../components/Icons";
import JsonLd from "../../components/JsonLd";
import PageHeader from "../../components/PageHeader";
import PipeSelectorSection from "../../components/PipeSelectorSection";
import {
  APPLICATIONS,
  CLASSES,
  COMPANY,
  CONSULTANT_NOTE,
  PIPE_LENGTH_FT,
  SIZES,
  type ClassId,
  classSlug,
  classesInLabel,
  getClassBySlug,
  whatsappUrl
} from "../../data/pipes";
import { QUOTE_HREF } from "../../data/site";
import { SITE_URL, absoluteUrl, pageMetadata } from "../../lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLASSES.map((c) => ({ slug: classSlug(c.id) }));
}

/** Selector defaults that land on each class. */
const SELECTOR_PRESET: Record<ClassId, { app: string; size: number }> = {
  II: { app: "storm", size: 18 },
  III: { app: "culvert", size: 24 },
  IV: { app: "culvert", size: 42 }
};

/** Method phrase for running text (keeps "Rocla" capitalised). */
const METHOD_PHRASE: Record<ClassId, string> = {
  II: "Rocla roller suspension",
  III: "Rocla roller suspension",
  IV: "centrifugal spinning"
};

const USE_CASE: Record<ClassId, string> = {
  II: "storm drains, sewerage and culverts under light to medium loads, and for irrigation channels and cable ducts",
  III: "road culverts and drainage under medium to heavy traffic loads",
  IV: "deep burial, highways and heavy-load critical infrastructure"
};

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cls = getClassBySlug(slug);
  if (!cls) return {};
  return pageMetadata({
    title: `ASTM C-76 ${cls.name} RCC Pipes | Dawood RCC Pipe Karachi`,
    description: `ASTM C-76 ${cls.name} RCC pipes, 12" to 48", Wall ${cls.wall}, D-load ${cls.dLoad}, made by ${METHOD_PHRASE[cls.id]}, ${PIPE_LENGTH_FT} ft length. For ${USE_CASE[cls.id]}. Made in Karachi since 1967.`,
    path: `/products/${slug}/`
  });
}

export default async function ClassPage({ params }: Props) {
  const { slug } = await params;
  const cls = getClassBySlug(slug);
  if (!cls) notFound();

  const apps = APPLICATIONS.filter((a) => classesInLabel(a.classes).includes(cls.id));
  const others = CLASSES.filter((c) => c.id !== cls.id);
  const wallKey = cls.wall === "C" ? "wallC" : "wallB";
  const path = `/products/${slug}/`;

  const specs: [string, string][] = [
    ["Standard", `ASTM C-76 ${cls.name} (also to ${COMPANY.alsoTo})`],
    ["D-Load (0.01\" crack / ultimate)", cls.dLoad],
    ["Wall type", `Wall ${cls.wall}`],
    ["Manufacturing method", cls.method],
    ["Length", `${PIPE_LENGTH_FT} ft`],
    ["Diameters", '12" – 48" (300 – 1200 mm)'],
    ["Joints", 'Socket & Spigot up to 24"; Tongue & Groove 30" and above']
  ];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `ASTM C-76 ${cls.name} RCC Pipe`,
    description: `${cls.description} Wall ${cls.wall}, D-load ${cls.dLoad}, ${cls.method}, ${PIPE_LENGTH_FT} ft length, 12" to 48".`,
    image: `${SITE_URL}/images/factory/hero-yard.jpg`,
    url: absoluteUrl(path),
    category: "Reinforced concrete pipe",
    brand: { "@type": "Brand", name: "Dawood RCC Pipe" },
    manufacturer: { "@id": `${SITE_URL}/#organization` },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Standard", value: "ASTM C-76" },
      { "@type": "PropertyValue", name: "D-Load", value: cls.dLoad },
      { "@type": "PropertyValue", name: "Wall type", value: `Wall ${cls.wall}` },
      { "@type": "PropertyValue", name: "Manufacturing method", value: cls.method },
      { "@type": "PropertyValue", name: "Length", value: `${PIPE_LENGTH_FT} ft` },
      { "@type": "PropertyValue", name: "Diameter range", value: '12" – 48"' }
    ]
  };

  const quoteMessage = `Assalam o Alaikum, I need a quotation for ASTM C-76 ${cls.name} RCC pipes. Size: __  Quantity: __`;

  return (
    <>
      <JsonLd data={productJsonLd} />
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" },
          { name: cls.name, path }
        ]}
        eyebrow={`ASTM C-76 · Wall ${cls.wall}`}
        title={`${cls.name} RCC Pipes`}
        lead={`${cls.description} Made in Karachi using ${METHOD_PHRASE[cls.id]}.`}
      >
        <dl className="mt-7 flex flex-wrap gap-3">
          {[
            ["D-Load", cls.dLoad],
            ["Wall", `Type ${cls.wall}`],
            ["Length", `${PIPE_LENGTH_FT} ft`],
            ["Sizes", '12" – 48"']
          ].map(([k, v]) => (
            <div key={k} className="rounded-lg border border-[#E6D3A8] bg-white/90 px-4 py-2.5">
              <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#777]">{k}</dt>
              <dd className="text-lg font-bold text-gold-text">{v}</dd>
            </div>
          ))}
        </dl>
      </PageHeader>

      <section aria-labelledby="spec-title" className="bg-white py-14 sm:py-16">
        <div className="wrap grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 id="spec-title" className="sub-heading !mt-0">
              {cls.name} Specification
            </h2>
            <table className="w-full overflow-hidden rounded-xl border border-line text-left text-[15px]">
              <tbody>
                {specs.map(([k, v]) => (
                  <tr key={k} className="border-t border-[#EEE] first:border-t-0 odd:bg-[#FBF8F2]">
                    <th scope="row" className="w-[42%] px-5 py-3 font-semibold text-[#555]">
                      {k}
                    </th>
                    <td className="px-5 py-3 font-semibold text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-sm text-muted">{CONSULTANT_NOTE}</p>
          </div>

          <div>
            <h2 className="sub-heading !mt-0">Recommended Applications</h2>
            <ul className="grid gap-3">
              {apps.map((a) => (
                <li key={a.title} className="rounded-xl border border-line bg-cream p-4">
                  <p className="font-bold text-ink">{a.title}</p>
                  <p className="mt-0.5 text-[14.5px] text-muted">{a.text}</p>
                  <p className="mt-2 flex flex-wrap gap-2">
                    <span className="tag-pill">{a.classes}</span>
                    <span className="tag-pill">{a.range}</span>
                  </p>
                </li>
              ))}
            </ul>
            <Link href="/applications/" className="mt-4 inline-block font-bold text-gold-text hover:text-gold-hover">
              All applications <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="sizes-title" className="border-y border-line bg-cream py-14 sm:py-16">
        <div className="wrap">
          <h2 id="sizes-title" className="sub-heading !mt-0">
            {cls.name} Sizes &amp; Wall {cls.wall} Thickness
          </h2>
          <div className="overflow-x-auto rounded-xl border border-[#E9E3D6] bg-white" role="region" aria-label={`${cls.name} sizes`} tabIndex={0}>
            <table className="w-full min-w-[520px] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b-2 border-gold bg-[#F1EAD9] text-ink">
                  <th scope="col" className="px-5 py-3.5 font-semibold">Diameter</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Wall {cls.wall} thickness</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Joint</th>
                  <th scope="col" className="px-5 py-3.5 font-semibold">Length</th>
                </tr>
              </thead>
              <tbody>
                {SIZES.map((s) => (
                  <tr key={s.in} className="border-t border-[#EEE] odd:bg-[#FBF8F2]">
                    <th scope="row" className="whitespace-nowrap px-5 py-3 font-normal">
                      <b>{s.in}&quot;</b> ({s.mm} mm)
                    </th>
                    <td className="whitespace-nowrap px-5 py-3">{s[wallKey]}</td>
                    <td className="whitespace-nowrap px-5 py-3">{s.joint}</td>
                    <td className="whitespace-nowrap px-5 py-3">{PIPE_LENGTH_FT} ft</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-white p-5">
              <h3 className="font-sans text-lg font-bold text-ink">Socket &amp; Spigot (12&quot; – 24&quot;)</h3>
              <p className="mt-1 text-[14.5px] text-muted">
                Smaller diameters are cast with a socket at one end and a spigot at the other for simple, aligned
                laying in trenches.
              </p>
            </div>
            <div className="rounded-xl border border-line bg-white p-5">
              <h3 className="font-sans text-lg font-bold text-ink">Tongue &amp; Groove (30&quot; – 48&quot;)</h3>
              <p className="mt-1 text-[14.5px] text-muted">
                Larger diameters use a tongue and groove joint for butt-jointed lines such as culverts and trunk
                drains.
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted">
            Wall thickness as per ASTM C-76. Other wall types on request.{" "}
            <Link href="/products/#size-chart" className="font-semibold text-gold-text hover:text-gold-hover">
              Full size chart (Wall A, B and C)
            </Link>
          </p>
        </div>
      </section>

      <PipeSelectorSection
        title={`Check if ${cls.name} Fits Your Project`}
        defaultApplication={SELECTOR_PRESET[cls.id].app}
        defaultSize={SELECTOR_PRESET[cls.id].size}
      />

      <section aria-labelledby="quote-cta" className="bg-cream py-14 sm:py-16">
        <div className="wrap">
          <div className="flex flex-col gap-5 rounded-2xl border border-line bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="quote-cta" className="font-sans text-xl font-bold text-ink">
                Need {cls.name} pipes for your project?
              </h2>
              <p className="mt-1 text-[15px] text-muted">
                Send the size and quantity on WhatsApp. Rates are shared in a formal quotation.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href={whatsappUrl(quoteMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp px-6">
                <WhatsAppIcon /> Quote on WhatsApp
              </a>
              <Link href={QUOTE_HREF} className="btn btn-outline px-6">
                Quote form
              </Link>
            </div>
          </div>
          <p className="mt-6 text-[15px] text-muted">
            Other classes:{" "}
            {others.map((o, i) => (
              <span key={o.id}>
                {i > 0 && " · "}
                <Link href={`/products/${classSlug(o.id)}/`} className="font-semibold text-gold-text hover:text-gold-hover">
                  ASTM C-76 {o.name}
                </Link>
              </span>
            ))}
          </p>
        </div>
      </section>
    </>
  );
}
