import PageHeader from "../components/PageHeader";
import DataSheetBox from "../components/DataSheetBox";
import { ApplicationsGrid, ClassCards } from "../components/Products";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: 'RCC Pipes – ASTM C-76 Class II, III & IV, 12" to 48" | Dawood RCC Pipe',
  description:
    'ASTM C-76 reinforced cement concrete pipes in Class II, III and IV, 12" to 48", 8 ft length, Wall B and Wall C. Technical data sheet on request. Made in Karachi.',
  path: "/products/"
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Products", path: "/products/" }
        ]}
        eyebrow="Our Products"
        title={'ASTM C-76 RCC Pipes, 12" to 48"'}
        lead="Reinforced cement concrete pipes in Class II, III and IV, manufactured in Karachi for drainage, sewerage, culverts and utility works."
      />

      <section aria-labelledby="classes-title" className="bg-page py-14 sm:py-16">
        <div className="wrap">
          <h2 id="classes-title" className="sub-heading !mt-0">
            ASTM C-76 Pipe Classes
          </h2>
          <ClassCards />
        </div>
      </section>

      <section aria-labelledby="applications-title" className="border-y border-line bg-white py-14 sm:py-16">
        <div className="wrap">
          <h2 id="applications-title" className="sub-heading !mt-0">
            Where Our Pipes Are Used
          </h2>
          <ApplicationsGrid />
        </div>
      </section>

      <section aria-labelledby="data-sheet-title" className="bg-page py-14 sm:py-16">
        <div className="wrap">
          <h2 id="data-sheet-title" className="sub-heading !mt-0">
            Technical Data Sheet on Request
          </h2>
          <DataSheetBox id="data-sheet" />
        </div>
      </section>
    </>
  );
}
