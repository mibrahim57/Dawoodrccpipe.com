import Clients from "../components/Clients";
import PageHeader from "../components/PageHeader";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Our Clients – Government, Developers & Contractors | Dawood RCC Pipe",
  description:
    "Government authorities, developers, contractors and industry that have used Dawood RCC Pipe, including KW&SC, KDA, KMC, Karachi Port Trust, FWO and DHA Karachi.",
  path: "/clients/"
});

export default function ClientsPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Clients", path: "/clients/" }
        ]}
        eyebrow="Our Clients"
        title="Clients Who Rely on Dawood RCC Pipe"
        lead="Public bodies, housing developers, contractors and industry across Karachi and Pakistan."
      />
      {/* Client grid and CTA strip, unchanged */}
      <Clients />
    </>
  );
}
