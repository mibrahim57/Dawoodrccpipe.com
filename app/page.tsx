import Clients from "./components/Clients";
import Hero from "./components/Hero";
import { FactoryPreview, ProductsPreview, QualityPreview } from "./components/HomePreviews";
import PipeSelectorSection from "./components/PipeSelectorSection";
import Ticker from "./components/Ticker";
import WhyChoose from "./components/WhyChoose";

// Home page metadata (title, description, canonical "/", OG/Twitter) comes from the root layout defaults.
export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <Hero />
      <PipeSelectorSection />
      <Ticker />
      <ProductsPreview />
      <QualityPreview />
      <FactoryPreview />
      <WhyChoose />
      {/* Unchanged client grid; its built-in CTA strip is the page's final call to action. */}
      <Clients />
    </>
  );
}
