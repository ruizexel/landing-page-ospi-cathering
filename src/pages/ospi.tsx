import { Helmet } from "react-helmet-async";
import Navbar from "@/components/ospi/navbar";
import Hero from "@/components/ospi/sections/hero";
import About from "@/components/ospi/about";
import Services from "@/components/ospi/sections/services";
import Menus from "@/components/ospi/sections/menus";
import Gallery from "@/components/ospi/sections/gallery";
import Process from "@/components/ospi/sections/process";
import Contact from "@/components/ospi/contact";
import Footer from "@/components/ospi/sections/footer";

export default function Ospi() {
  return (
    <div className="ospi-landing bg-ospi-red-deep font-clean text-ospi-cream">
      <Helmet>
        <title>Ospina Catering — Gastronomía y logística para eventos</title>
        <meta name="description" content="Gastronomía, planeación y logística para bodas, eventos corporativos y celebraciones privadas. Ospina Catering cuida tu evento de principio a fin." />
        <meta name="theme-color" content="#321019" />
      </Helmet>
      <a href="#contenido" className="ospi-skip">Saltar al contenido</a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <About />
        <Services />
        <Menus />
        <Gallery />
        <Process />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
