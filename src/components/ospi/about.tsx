import { ActionLink, SectionHeading } from "./atoms";
import { capabilities, imagery } from "./content";

export default function About() {
  return (
    <section id="nosotros" className="ospi-section">
      <div className="ospi-container">
        <div className="grid items-center gap-12 md:grid-cols-2 lg:gap-24">
          <div className="ospi-portrait">
            <div className="ospi-frame">
              <img loading="lazy" src={imagery.chef} alt="Chef de cocina colocando las hierbas sobre el plato" />
            </div>
            <div className="ospi-seal" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs><path id="seal-ring" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1 -92 0" /></defs>
                <text><textPath href="#seal-ring" textLength="289">OSPINA CATERING · OSPINA CATERING · </textPath></text>
              </svg>
              <span className="ospi-mark" />
            </div>
          </div>
          <div className="ospi-reveal">
            <SectionHeading eyebrow="01 / Quiénes somos" title="El buen gusto" accent="en cada detalle." />
            <p className="mt-8 max-w-lg leading-relaxed text-ospi-cream/85">En Ospina Catering reunimos a cocineros, anfitriones y un equipo de logística alrededor de una misma mesa. La tuya.</p>
            <p className="mt-5 max-w-lg leading-relaxed text-ospi-cream/75">Empezamos por escucharte. A partir de tus gustos y los de tus invitados, diseñamos los platos, preparamos el espacio y coordinamos cada tiempo del servicio.</p>
            <dl className="my-9 grid max-w-md grid-cols-2 border-t border-ospi-gold/25 pt-6">
              <div><dt className="font-serif text-5xl">+250</dt><dd className="mt-2 text-[10px] uppercase tracking-[0.15em] text-ospi-gold">Eventos realizados</dd></div>
              <div className="border-l border-ospi-gold/25 pl-5"><dt className="font-serif text-5xl">6 años</dt><dd className="mt-2 text-[10px] uppercase tracking-[0.15em] text-ospi-gold">De experiencia</dd></div>
            </dl>
            <ActionLink href="#servicios" variant="text">Conoce los servicios</ActionLink>
          </div>
        </div>
        <div className="ospi-reveal mt-16 grid gap-8 border-t border-ospi-gold/25 pt-9 md:mt-20 md:grid-cols-3 md:gap-12">
          {capabilities.map(({ title, description }) => (
            <div key={title}>
              <h3 className="font-serif text-3xl italic text-ospi-gold">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-75">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
