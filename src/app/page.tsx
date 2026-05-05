import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Solution from "@/components/Solution";
import ProductComparison from "@/components/ProductComparison";
import Benefits from "@/components/Benefits";
import TargetCustomers from "@/components/TargetCustomers";
import Stats from "@/components/Stats";
import ContactForm from "@/components/ContactForm";
import ProductsExtra from "@/components/ProductsExtra";
import CtaBottom from "@/components/CtaBottom";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Solution />
        <div id="produkty">
          <ProductComparison />
        </div>
        <div id="vyhody">
          <Benefits />
        </div>
        <TargetCustomers />
        <Stats />
        <ContactForm />
        <ProductsExtra />
        <CtaBottom />
      </main>
      <Footer />
    </>
  );
}
