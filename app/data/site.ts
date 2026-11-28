/**
 * Site-level settings that are not pipe data.
 * LINKEDIN_URL: set to the company LinkedIn page. While empty, the LinkedIn
 * icon is hidden so the footer never shows a dead link.
 */
export const LINKEDIN_URL = "";

export const FORMSPREE_ENDPOINT = "https://formspree.io/f/maeyqeal";

export const NAV_ITEMS = [
  { href: "#about", label: "About" },
  { href: "#products", label: "Products" },
  { href: "#applications", label: "Applications" },
  { href: "#quality", label: "Quality" },
  { href: "#clients", label: "Our Clients" },
  { href: "#contact", label: "Contact" }
] as const;

export const BUILD_YEAR = new Date().getFullYear();
