import { ShopProvider } from "../components/ShopContext";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Catalog from "../components/Catalog";
import About from "../components/About";
import Gallery from "../components/Gallery";
import WhyUs from "../components/WhyUs";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <ShopProvider>
      <Loader />
      <Navbar />
      <main>
        <Hero />
        <Catalog />
        <About />
        <Gallery />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </ShopProvider>
  );
}
