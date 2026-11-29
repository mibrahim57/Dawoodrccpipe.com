import PageHeader from "../components/PageHeader";
import Quality from "../components/Quality";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Quality & Testing – ASTM C-76 Load Tests | Dawood RCC Pipe",
  description:
    "Three-edge bearing (D-load) tests, steel reinforcement to ASTM C-76, concrete strength and absorption tests, test certificates and factory inspection. See inside our Karachi factory.",
  path: "/quality/"
});

export default function QualityPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Quality & Testing", path: "/quality/" }
        ]}
        eyebrow="Quality & Testing"
        title="Quality & Testing to ASTM C-76"
        lead="How we test and document every class of RCC pipe, and a look inside our factory on the Super Highway, Karachi."
      />
      <Quality />
    </>
  );
}
