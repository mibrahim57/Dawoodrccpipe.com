import { CLIENTS, CLIENT_GROUPS, type Client } from "../data/clients";

function ClientCard({ client }: { client: Client }) {
  return (
    <li className="group flex h-[100px] flex-col items-center justify-center gap-2 rounded-xl border border-line bg-white px-3 text-center transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(60,40,10,.08)] lg:h-[120px]">
      {client.logo ? (
        <img
          src={client.logo.src}
          alt={client.name}
          width={client.logo.width}
          height={client.logo.height}
          loading="lazy"
          decoding="async"
          className="h-auto max-h-[40px] w-auto max-w-[85%] object-contain opacity-70 grayscale transition duration-200 group-hover:opacity-100 group-hover:grayscale-0 lg:max-h-[48px]"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-edge bg-gold-tint text-[13px] font-bold tracking-wide text-[#9A6A0F]"
        >
          {client.shortName}
        </span>
      )}
      <span title={client.name} className="line-clamp-2 text-[12px] leading-tight text-muted">
        {client.name}
      </span>
    </li>
  );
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
          <a href="#quote" className="btn btn-gold shrink-0 px-7">
            Request a Quote <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
