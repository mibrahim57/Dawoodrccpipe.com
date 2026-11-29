import { COMPANY } from "../data/pipes";
import { LINKEDIN_URL } from "../data/site";
import { CurrentYear } from "./DynamicYear";
import { LinkedInIcon } from "./Icons";

const columns: { title: string; links: { href: string; label: string; external?: boolean }[] }[] = [
  {
    title: "Products",
    links: [
      { href: "/products/class-ii/", label: "Class II Pipes" },
      { href: "/products/class-iii/", label: "Class III Pipes" },
      { href: "/products/class-iv/", label: "Class IV Pipes" },
      { href: "/products/#size-chart", label: "Size Chart" }
    ]
  },
  {
    title: "Company",
    links: [
      { href: "/about/", label: "About Us" },
      { href: "/applications/", label: "Applications" },
      { href: "/quality/", label: "Quality & Testing" },
      { href: "/clients/", label: "Our Clients" }
    ]
  },
  {
    title: "Contact",
    links: [
      { href: "/contact/", label: "Get a Quote" },
      { href: `mailto:${COMPANY.email}`, label: "Email Us" },
      { href: `tel:${COMPANY.phoneTel}`, label: "Call Us" },
      { href: COMPANY.mapsUrl, label: COMPANY.address, external: true }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="bg-parchment pb-44 pt-14 text-[#555] sm:pb-12 lg:pb-10 lg:pt-16">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <p className="font-serif text-[1.75rem] font-bold text-ink">Dawood RCC Pipe</p>
            <p className="mt-3 max-w-[340px] text-[15px] leading-relaxed">
              Manufacturers of ASTM C-76 RCC pipes since 1967. Karachi, Pakistan.
            </p>
            {LINKEDIN_URL && (
              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Dawood RCC Pipe on LinkedIn"
                className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A66C2] text-white hover:bg-[#004182]"
              >
                <LinkedInIcon />
              </a>
            )}
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="mb-4 font-sans text-[13px] font-bold uppercase tracking-[0.2em] text-[#222]">
                {col.title}
              </h2>
              <ul className="grid gap-2.5 text-[15px]">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="hover:text-gold-hover"
                      {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-5 border-t border-[#D8CFBD] pt-6 text-[13px] lg:flex-row lg:items-center lg:justify-between lg:pr-64">
          <p>
            © <CurrentYear /> Dawood RCC Pipe, Karachi, Pakistan. Established 1967.
          </p>
          <ul className="flex flex-wrap gap-2.5" aria-label="Standards">
            {["ASTM C-76", "Class II", "Class III", "Class IV"].map((b) => (
              <li key={b} className="rounded border border-[#C9A65A] bg-white px-4 py-2 text-gold-text">
                {b}
              </li>
            ))}
          </ul>
          <p>
            Powered by{" "}
            <a
              href="https://dawoodtech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-ink hover:text-gold-hover"
            >
              Dawood Technologies
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
