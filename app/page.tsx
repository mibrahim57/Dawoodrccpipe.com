import Clients from "./components/Clients";
import About from "./components/About";
import Assistant from "./components/assistant/Assistant";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PipeSelectorSection from "./components/PipeSelectorSection";
import Products from "./components/Products";
import Quality from "./components/Quality";
import Ticker from "./components/Ticker";
import WhyChoose from "./components/WhyChoose";

export const dynamic = "force-static";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:font-semibold focus:shadow"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <PipeSelectorSection />
        <Ticker />
        <About />
        <Products />
        <Quality />
        <WhyChoose />
        <Contact />
        <Clients />
      </main>
      <Footer />
      <Assistant />
    </>
  );
}
