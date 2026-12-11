import { ActionLink, Logo, SectionHeading } from "./atoms";
import { capabilities } from "./content";

export default function About() {
  return (
    <section id="nosotros" className="ospi-section bg-ospi-red-deep text-ospi-cream">
      <div className="ospi-container">
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1fr] lg:gap-24">
          <div className="flex flex-col items-center justify-center py-6 lg:py-12">
            <Logo loading="lazy" className="ospi-about-logo w-full max-w-[260px] sm:max-w-[340px] lg:max-w-[400px]" />
            <p className="mt-9 text-center text-[10px] uppercase tracking-[0.25em] text-ospi-gold">Gastronomía · Planeación · Logística</p>
          </div>
          <div>
            <SectionHeading eyebrow="01 / Quiénes somos" title={<>El buen gusto está<br />en cada decisión.</>} accent="Y en cada detalle." />
            <p className="mt-8 max-w-lg text-base leading-relaxed opacity-80">Somos Ospina Catering. Reunimos cocina, planeación y logística para dar forma a celebraciones que se sienten tan bien como se ven.</p>
            <p className="mt-5 max-w-lg text-base leading-relaxed opacity-75">Nuestra labor empieza mucho antes del primer plato: escuchamos tu idea, diseñamos la propuesta gastronómica y organizamos el montaje, los tiempos y el servicio. Cada parte del evento responde a una misma intención.</p>
            <p className="mt-5 max-w-lg text-base leading-relaxed opacity-75">Bodas, encuentros corporativos y celebraciones privadas. Te acompañamos con una mirada integral para que puedas concentrarte en lo que hace especial la ocasión: vivirla.</p>
            <dl className="my-9 grid max-w-sm grid-cols-2 border-t border-ospi-gold/25 pt-6">
              <div><dt className="font-serif text-4xl">+250</dt><dd className="mt-2 text-[10px] uppercase tracking-[0.15em] opacity-70">Eventos realizados</dd></div>
              <div className="border-l border-ospi-gold/25 pl-7"><dt className="font-serif text-4xl">6 años</dt><dd className="mt-2 text-[10px] uppercase tracking-[0.15em] opacity-70">De experiencia</dd></div>
            </dl>
            <ActionLink href="#servicios" variant="text">Descubre lo que podemos crear</ActionLink>
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t border-ospi-gold/25 pt-9 md:mt-20 md:grid-cols-3 md:gap-12">
          {capabilities.map(({ number, title, description }) => <div key={number}><p className="text-[10px] tracking-widest text-ospi-gold">{number} /</p><h3 className="mt-4 font-serif text-3xl">{title}</h3><p className="mt-3 text-sm leading-relaxed opacity-75">{description}</p></div>)}
        </div>
      </div>
    </section>
  );
}
