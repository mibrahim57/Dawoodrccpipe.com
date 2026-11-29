import Link from "next/link";
import { QUOTE_HREF } from "../data/site";
import { CLIENTS, CLIENT_GROUPS, type Client, type ClientGroup } from "../data/clients";
import { Icon } from "./Icons";

const SECTOR_ICON: Record<ClientGroup, string> = {
  "Government & Public Bodies": "landmark",
  "Developers & Housing": "home",
  "Contractors & Consultants": "hardHat",
  Industry: "factory"
};

function LogoCard({ client }: { client: Client & { logo: NonNullable<Client["logo"]> } }) {
  return (
    <li className="group flex h-[100px] flex-col items-center justify-center gap-2 rounded-xl border border-line bg-white px-3 text-center transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(60,40,10,.08)] lg:h-[120px]">
      <img
        src={client.logo.src}
        alt={client.name}
        width={client.logo.width}
        height={client.logo.height}
        loading="lazy"
        decoding="async"
        className="h-auto max-h-[40px] w-auto max-w-[85%] object-contain opacity-70 grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0 lg:max-h-[48px]"
      />
      <span title={client.name} className="line-clamp-2 text-[12px] leading-tight text-muted">
        {client.name}
      </span>
    </li>
  );
}

function WordmarkCard({ client }: { client: Client }) {
  return (
    <li>
      <div
        role="img"
        aria-label={client.name}
        title={client.name}
        tabIndex={0}
        className="group relative flex h-[100px] flex-col items-center justify-center overflow-hidden rounded-xl border border-line bg-[linear-gradient(180deg,#FFFFFF,#FDFBF7)] px-5 pt-2 text-center lg:px-6 lg:pt-0 transition duration-200 hover:-translate-y-[3px] hover:border-[#E3C98F] hover:shadow-[0_14px_30px_rgba(60,40,10,.10)] focus-visible:-translate-y-[3px] focus-visible:border-[#E3C98F] focus-visible:shadow-[0_14px_30px_rgba(60,40,10,.10)] focus-visible:outline-none lg:h-[120px]"
      >
        {/* Gold edge bar, revealed on hover/focus */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-[3px] bg-[linear-gradient(180deg,#E0A93A,#B47D14)] opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        />
        <Icon
          name={SECTOR_ICON[client.group]}
          size={18}
          aria-hidden="true"
          className="absolute right-2 top-2 text-[#B9862A] opacity-75"
        />
        <span
          aria-hidden="true"
          className="line-clamp-2 font-serif text-[17px] font-bold leading-[1.1] text-[#2A2620] transition-colors duration-200 group-hover:text-gold-text group-focus-visible:text-gold-text lg:text-[20.5px]"
        >
          {client.wordmark}
        </span>
        <span aria-hidden="true" className="mb-[7px] mt-2 h-[2px] w-[26px] shrink-0 rounded-full bg-gold" />
        <span
          aria-hidden="true"
          className="line-clamp-2 text-[9.5px] font-bold uppercase leading-snug tracking-[0.2em] text-[#8B8172] lg:text-[10px]"
        >
          {client.sub}
        </span>
      </div>
    </li>
  );
}

function ClientCard({ client }: { client: Client }) {
  return client.logo ? <LogoCard client={{ ...client, logo: client.logo }} /> : <WordmarkCard client={client} />;
}

export default function Clients() {
  return (
    <section id="clients" aria-labelledby="clients-title" className="border-t border-line bg-sand py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <p className="eyebrow">Our Clients</p>
        <h2 id="clients-title" className="section-title">
          Trusted by Pakistan&apos;s Leading Organisations
        </h2>
        <p className="lead">
          Government authorities, developers, contractors and industry have relied on Dawood RCC Pipe since 1967.
        </p>

        <div className="mt-10">
          {CLIENT_GROUPS.map((group) => {
            const items = CLIENTS.filter((c) => c.group === group);
            if (!items.length) return null;
            const headingId = `clients-${group.toLowerCase().replace(/[^a-z]+/g, "-")}`;
            return (
              <div key={group} className="mt-8 first:mt-0">
                <h3
                  id={headingId}
                  className="mb-4 flex items-center gap-3 font-sans text-xs font-bold uppercase tracking-[0.18em] text-gold-text after:h-px after:flex-1 after:bg-[#E6D3A8] after:content-['']"
                >
                  {group}
                </h3>
                <ul aria-labelledby={headingId} className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:gap-4 xl:grid-cols-6">
                  {items.map((c) => (
                    <ClientCard key={c.name} client={c} />
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-col gap-5 rounded-2xl border border-line bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-lg font-bold text-ink sm:text-xl">Working on a government or private project?</p>
            <p className="mt-1 text-[15px] text-muted">
              Join the organisations that trust Dawood RCC Pipe. Get a quotation within 24 hours.
            </p>
          </div>
          <Link href={QUOTE_HREF} className="btn btn-gold shrink-0 px-7">
            Request a Quote <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
