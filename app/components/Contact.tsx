import { COMPANY, whatsappUrl } from "../data/pipes";
import { Icon, WhatsAppIcon } from "./Icons";
import QuoteForm from "./QuoteForm";

const details = [
  {
    icon: "mapPin",
    title: COMPANY.addressLabel,
    body: (
      <a
        href={COMPANY.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-ink underline decoration-gold/50 underline-offset-2 hover:text-gold-hover"
      >
        {COMPANY.address}
        <span className="sr-only"> (opens Google Maps)</span>
      </a>
    )
  },
  {
    icon: "phone",
    title: "Phone & WhatsApp",
    body: (
      <a href={`tel:${COMPANY.phoneTel}`} className="font-semibold text-ink hover:text-gold-hover">
        {COMPANY.phoneDisplay}
      </a>
    )
  },
  {
    icon: "mail",
    title: "Email",
    body: (
      <a href={`mailto:${COMPANY.email}`} className="font-semibold text-ink hover:text-gold-hover">
        {COMPANY.email}
      </a>
    )
  },
  {
    icon: "clock",
    title: "Business Hours",
    body: <>{COMPANY.hours}</>
  },
  {
    icon: "user",
    title: "Contact Person",
    body: (
      <>
        {COMPANY.contactPerson}, {COMPANY.contactRole}
      </>
    )
  }
];

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-sand py-16 sm:py-20 lg:py-24">
      <div className="wrap">
        <p className="eyebrow">Get In Touch</p>
        <h2 id="contact-title" className="section-title">
          Request a <em className="italic text-gold">Quote</em> Today
        </h2>
        <p className="lead">
          Send your pipe class, diameter and quantity. Our team replies quickly with a formal quotation.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-10">
          <div id="quote" className="scroll-mt-24 rounded-2xl border border-line bg-white p-5 shadow-card sm:p-8">
            <h3 className="mb-5 font-sans text-xl font-bold text-ink">Quote Request</h3>
            <QuoteForm />
          </div>

          <div className="rounded-2xl border border-line bg-white p-5 shadow-card sm:p-8">
            <h3 className="font-sans text-xl font-bold text-ink">Talk to Our Team</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">
              Technical questions, test reports or a factory visit, call or WhatsApp us directly.
            </p>
            <ul className="mt-6 grid gap-5">
              {details.map((d) => (
                <li key={d.title} className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-gold-edge bg-gold-tint text-gold-text">
                    <Icon name={d.icon} size={20} />
                  </span>
                  <span>
                    <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#777]">{d.title}</span>
                    <span className="mt-0.5 block text-[15px] leading-snug text-ink">{d.body}</span>
                  </span>
                </li>
              ))}
            </ul>
            <a
              href={whatsappUrl("Assalam o Alaikum, I would like a quotation for RCC pipes.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp mt-6 w-full"
            >
              <WhatsAppIcon /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
