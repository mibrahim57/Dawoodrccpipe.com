import type { Metadata } from "next";
import { COMPANY } from "../data/pipes";

export const SITE_URL = "https://dawoodrccpipe.com";
export const SITE_NAME = "Dawood RCC Pipe";
const DEFAULT_IMAGE = {
  url: "/images/factory/hero-yard.jpg",
  width: 3064,
  height: 946,
  alt: "RCC pipes in the Dawood RCC Pipe stock yard, Karachi"
};

/** Absolute URL for a site path (paths use trailing slashes to match the static export). */
export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

/** Per-page metadata: unique title/description, canonical, Open Graph and Twitter tags. */
export function pageMetadata({
  title,
  description,
  path,
  type = "website"
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: absoluteUrl(path),
      siteName: SITE_NAME,
      locale: "en_PK",
      title,
      description,
      images: [DEFAULT_IMAGE]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_IMAGE.url]
    }
  };
}

/** Organization / LocalBusiness JSON-LD, included on every page. */
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}${DEFAULT_IMAGE.url}`,
  description:
    "Manufacturer of ASTM C-76 Class II, III and IV reinforced cement concrete (RCC) pipes, 12\" to 48\", in Karachi since 1967.",
  foundingDate: "1967",
  telephone: "+92 300 2607710",
  email: COMPANY.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kathore, Super Highway",
    addressLocality: "Kathore, Gadap Town, Karachi",
    addressRegion: "Sindh",
    addressCountry: "PK"
  },
  hasMap: COMPANY.mapsUrl,
  areaServed: "PK",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "17:00"
  }
};

export interface Crumb {
  name: string;
  path: string;
}

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path)
    }))
  };
}
