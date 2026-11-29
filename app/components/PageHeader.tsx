import Link from "next/link";
import type { ReactNode } from "react";
import { breadcrumbJsonLd, type Crumb } from "../lib/seo";
import JsonLd from "./JsonLd";

/**
 * Inner-page header band: visible breadcrumbs (+ BreadcrumbList JSON-LD),
 * eyebrow, the page's single H1, lead text and optional extras.
 */
export default function PageHeader({
  crumbs,
  eyebrow,
  title,
  lead,
  children
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-sand">
      <img
        src="/images/factory/hero-yard-sm.jpg"
        alt=""
        width={1200}
        height={370}
        className="absolute inset-0 h-full w-full object-cover opacity-[.22]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,rgba(246,242,234,.98)_0%,rgba(246,242,234,.94)_55%,rgba(246,242,234,.7)_100%)]"
      />
      <div className="wrap relative py-10 sm:py-14">
        <JsonLd data={breadcrumbJsonLd(crumbs)} />
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-muted">
            {crumbs.map((c, i) => {
              const last = i === crumbs.length - 1;
              return (
                <li key={c.path} className="flex items-center gap-2">
                  {last ? (
                    <span aria-current="page" className="font-semibold text-ink">
                      {c.name}
                    </span>
                  ) : (
                    <>
                      <Link href={c.path} className="hover:text-gold-hover hover:underline">
                        {c.name}
                      </Link>
                      <span aria-hidden="true" className="text-[#B9AE9A]">
                        /
                      </span>
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
        <h1 className={`${eyebrow ? "mt-3" : "mt-6"} max-w-4xl font-serif text-[2.4rem] font-bold leading-[1.05] text-ink sm:text-5xl lg:text-[3.5rem]`}>
          {title}
        </h1>
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
