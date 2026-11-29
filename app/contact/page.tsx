import Contact from "../components/Contact";
import FactoryMap from "../components/FactoryMap";
import PageHeader from "../components/PageHeader";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Contact & Quotation | Dawood RCC Pipe, Kathore, Karachi",
  description:
    "Request a quotation for ASTM C-76 RCC pipes. Call or WhatsApp +92 300-2607710, email info@dawoodrccpipe.com, or visit our factory & office at Kathore, Super Highway, Karachi. Mon–Sat 9 AM – 5 PM.",
  path: "/contact/"
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact/" }
        ]}
        eyebrow="Contact"
        title="Contact Dawood RCC Pipe"
        lead="Send your pipe class, diameter and quantity for a quotation, or call and WhatsApp us directly."
      />
      <Contact />
      <FactoryMap heading="Visit Our Factory" />
    </>
  );
}
