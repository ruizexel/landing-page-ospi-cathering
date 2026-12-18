import { useEffect, useRef } from "react";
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
  const landing = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    });
    landing.current?.querySelectorAll(".ospi-reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={landing} className="ospi-landing bg-ospi-red-deep font-clean text-ospi-cream">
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
