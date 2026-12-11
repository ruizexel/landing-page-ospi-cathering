import { ActionLink, Brand } from "../atoms";

export default function Footer() {
  return (
    <footer className="border-t border-ospi-gold/15 bg-ospi-red-deep py-10 md:py-14">
      <div className="ospi-container">
        <div className="flex flex-col justify-between gap-8 border-b border-ospi-cream/15 pb-9 sm:flex-row sm:items-center">
          <Brand />
          <p className="font-serif text-2xl italic text-ospi-cream/70">El placer de celebrar. La tranquilidad de confiar.</p>
          <ActionLink href="#inicio" variant="text" className="shrink-0">Volver arriba</ActionLink>
        </div>
        <div className="mt-6 flex flex-wrap justify-between gap-4 text-[10px] uppercase tracking-[0.15em] text-ospi-cream/50">
          <p>© {new Date().getFullYear()} Ospina Catering</p><p>Gastronomía · Planeación · Logística</p>
        </div>
      </div>
    </footer>
  );
}
