import Link from "next/link";
import { Icon, WhatsAppIcon } from "../components/Icons";
import PageHeader from "../components/PageHeader";
import { APPLICATIONS, classSlug, classesInLabel, whatsappUrl } from "../data/pipes";
import { QUOTE_HREF } from "../data/site";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "RCC Pipe Applications – Drainage, Sewerage, Culverts | Dawood RCC Pipe",
  description:
    "Where ASTM C-76 RCC pipes are used: storm water drainage, sewerage lines, road and highway culverts, irrigation channels, cable ducts and industrial or housing projects, with the recommended class and sizes.",
  path: "/applications/"
});

export default function ApplicationsPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Applications", path: "/applications/" }
        ]}
        eyebrow="Applications"
        title="Where Our RCC Pipes Are Used"
        lead="Six common uses for ASTM C-76 RCC pipes, with the class and size range normally specified for each. Final class as per your consultant's design."
      />
      <section aria-label="Applications" className="bg-cream py-14 sm:py-16">
        <div className="wrap">
          <ul className="grid gap-5 md:grid-cols-2">
            {APPLICATIONS.map((a) => {
              const classes = classesInLabel(a.classes);
              const message = `Assalam o Alaikum, I need a quotation for RCC pipes for ${a.title.toLowerCase()}. Size: __  Class: __  Quantity: __`;
              return (
                <li key={a.title} className="flex flex-col rounded-2xl border border-line bg-white p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-[10px] border border-gold-edge bg-gold-tint text-gold-text">
                      <Icon name={a.icon} size={24} />
                    </span>
                    <div>
                      <h2 className="font-sans text-xl font-bold text-ink">{a.title}</h2>
                      <p className="mt-1 text-[15px] text-muted">{a.text}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#444]">{a.detail}</p>
                  <dl className="mt-4 grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-cream px-4 py-3">
                      <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#777]">Recommended class</dt>
                      <dd className="mt-0.5 font-bold text-ink">
                        {classes.map((c, i) => (
                          <span key={c}>
                            {i > 0 && " / "}
                            <Link href={`/products/${classSlug(c)}/`} className="text-gold-text hover:text-gold-hover">
                              Class {c}
                            </Link>
                          </span>
                        ))}
                      </dd>
                    </div>
                    <div className="rounded-lg bg-cream px-4 py-3">
                      <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#777]">Typical sizes</dt>
                      <dd className="mt-0.5 font-bold text-ink">{a.range}</dd>
                    </div>
                  </dl>
                  <div className="mt-5 flex flex-col gap-3 pt-1 sm:mt-auto sm:flex-row">
                    <Link href={QUOTE_HREF} className="btn btn-gold px-6">
                      Get a quote
                    </Link>
                    <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="btn btn-outline px-6">
                      <WhatsAppIcon size={18} /> WhatsApp
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-8 text-[15px] text-muted">
            Not sure which class you need?{" "}
            <Link href="/#pipe-selector" className="font-bold text-gold-text hover:text-gold-hover">
              Use the Pipe Selector <span aria-hidden="true">→</span>
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
