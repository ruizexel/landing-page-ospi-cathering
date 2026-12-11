import { ArrowDown } from "lucide-react";
import { ActionLink } from "../atoms";
import { pillars } from "../content";

export default function Hero() {
  return (
    <section id="inicio" className="ospi-hero relative isolate overflow-hidden bg-ospi-red-grad">
      <div aria-hidden="true" className="ospi-hero-orbit" />
      <div className="ospi-container relative pb-10 pt-36 md:pt-44 lg:pt-48">
        <div className="flex items-center gap-4">
          <span aria-hidden="true" className="h-px w-10 bg-ospi-gold" />
          <p className="ospi-eyebrow">Ospina Catering / Gastronomía & logística</p>
        </div>
        <h1 className="mt-9 max-w-5xl font-serif text-[clamp(3.9rem,8.8vw,8.1rem)] font-normal leading-[0.93] tracking-[-0.04em]">
          El arte de reunir.<br /><em className="text-ospi-gold">El cuidado de todo.</em>
        </h1>
        <div className="mt-10 grid gap-8 md:mt-12 lg:grid-cols-[1fr_0.8fr] lg:items-end lg:gap-20">
          <p className="max-w-lg text-base font-light leading-relaxed text-ospi-cream/80 md:text-lg">Creamos eventos que se disfrutan de principio a fin. Gastronomía, planeación y logística en una misma experiencia, pensada alrededor de ti.</p>
          <div className="flex flex-wrap items-center gap-6 lg:justify-end">
            <ActionLink href="#contacto">Hablemos de tu evento</ActionLink>
            <a href="#nosotros" className="ospi-text-link">Nuestra esencia<ArrowDown size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="mb-12 mt-16 grid grid-cols-2 gap-x-5 gap-y-5 border-t border-ospi-gold/30 pt-7 md:mt-20 md:grid-cols-4 md:gap-8">
          {pillars.map((pillar, index) => <p key={pillar} className="flex items-center gap-3 text-[9px] uppercase leading-relaxed tracking-[0.17em] text-ospi-cream/75"><span className="font-serif text-base text-ospi-gold">0{index + 1}</span>{pillar}</p>)}
        </div>
      </div>
    </section>
  );
}
