import PageHeader from "../components/PageHeader";
import { ApplicationsGrid, ClassCards, SizeChart } from "../components/Products";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: 'RCC Pipes – ASTM C-76 Class II, III & IV, 12" to 48" | Dawood RCC Pipe',
  description:
    'ASTM C-76 reinforced cement concrete pipes in Class II, III and IV, 12" to 48" (300–1200 mm), 8 ft length, Wall B and Wall C. Size and wall thickness chart. Made in Karachi.',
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

      <section aria-labelledby="classes-title" className="bg-cream py-14 sm:py-16">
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

      <section id="size-chart" aria-labelledby="size-chart-title" className="scroll-mt-24 bg-cream py-14 sm:py-16">
        <div className="wrap">
          <h2 id="size-chart-title" className="sub-heading !mt-0">
            Size &amp; Wall Thickness Chart
          </h2>
          <SizeChart />
        </div>
      </section>
    </>
  );
}
