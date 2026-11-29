/**
 * Site-level settings that are not pipe data.
 * LINKEDIN_URL: set to the company LinkedIn page. While empty, the LinkedIn
 * icon is hidden so the footer never shows a dead link.
 */
export const LINKEDIN_URL = "";

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/maeyqeal";

export interface NavItem {
  href: string;
  label: string;
  children?: { href: string; label: string }[];
}

/** Paths use trailing slashes to match the static export (trailingSlash: true). */
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Home" },
  {
    href: "/products/",
    label: "Products",
    children: [
      { href: "/products/class-ii/", label: "Class II Pipes" },
      { href: "/products/class-iii/", label: "Class III Pipes" },
      { href: "/products/class-iv/", label: "Class IV Pipes" },
      { href: "/products/#size-chart", label: "Size Chart" }
    ]
  },
  { href: "/applications/", label: "Applications" },
  { href: "/quality/", label: "Quality" },
  { href: "/about/", label: "About" },
  { href: "/clients/", label: "Clients" },
  { href: "/contact/", label: "Contact" }
];

export const QUOTE_HREF = "/contact/#quote";

export const BUILD_YEAR = new Date().getFullYear();
