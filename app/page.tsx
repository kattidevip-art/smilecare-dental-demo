import Animations from "@/components/Animations";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import WhyUs from "@/components/WhyUs";

export default function Home() {
  return (
    <Animations>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-heading"
      >
        Skip to main content
      </a>
      <p className="bg-heading px-4 py-2 text-center text-sm text-white">
        Demo website. SmileCare Dental is a fictional clinic.
      </p>
      <Header />
      <main id="main">
        <Hero />
        <Services />
        <About />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </Animations>
  );
}
