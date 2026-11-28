const clients = [
  "Public Procurement Regulatory Authority (PPRA)",
  "Karachi Water & Sewerage Corporation",
  "Karachi Development Authority (KDA)",
  "Maqbool Associates",
  "Indusmen Corporation",
  "Civil Consultants",
  "A&D Associates",
  "Sindh Government Employees Co-operative Housing Society Limited",
  "R.M. Gulistan Engineers & Contractors",
  "Rehmani Group of Companies",
  "Burki Constructions",
  "Heryana Construction",
  "Al-Asif Sugar Mills Limited",
  "Co-operative Engineers Limited",
  "Irfan Limited",
  "Sultan Brothers Limited",
  "Pakistan Defence Officers Housing Authority, Karachi",
  "Bahria Town Karachi",
  "Karachi Metropolitan Corporation",
  "Karachi Port Trust",
  "Frontier Works Organization"
];

function ClientItems({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {clients.map((client) => (
        <span
          className="client-marquee-name flex min-h-[58px] shrink-0 items-center whitespace-nowrap text-[0.72rem] font-bold uppercase tracking-[0.03em] text-ink/85 sm:min-h-[66px] sm:text-[0.8rem] lg:min-h-[82px] lg:text-[1.02rem]"
          key={client}
        >
          {client}
        </span>
      ))}
    </div>
  );
}

export default function ClientMarquee() {
  return (
    <section
      id="clients"
      aria-labelledby="clients-title"
      className="overflow-hidden border-y border-line bg-cream py-10 sm:py-12 lg:py-14"
    >
      <div className="wrap mb-6 text-center lg:mb-7">
        <p className="eyebrow">Trusted By</p>
        <h2 id="clients-title" className="mt-2 font-serif text-[1.9rem] font-bold leading-none text-ink sm:text-[2.4rem] lg:text-[3rem]">
          Our Clients
        </h2>
      </div>
      <div className="client-marquee-rail relative overflow-hidden border-y border-gold/25 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-9 before:bg-gradient-to-r before:from-cream before:to-transparent before:content-[''] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-9 after:bg-gradient-to-l after:from-cream after:to-transparent after:content-[''] sm:before:w-14 sm:after:w-14 lg:before:w-28 lg:after:w-28">
        <div className="client-marquee-track">
          <ClientItems />
          <ClientItems hidden />
        </div>
      </div>
    </section>
  );
}
