import { SectionHeading } from "../atoms";
import { MenuCard } from "../cards";
import { menus } from "../content";

export default function Menus() {
  return (
    <section id="menus" className="ospi-section bg-ospi-red/20 text-ospi-cream">
      <div className="ospi-container">
        <div className="mb-14"><SectionHeading eyebrow="03 / Nuestra cocina" title="El buen gusto" accent="empieza aquí." centered description="Tres maneras de encontrarnos alrededor de la mesa. Un punto de partida para crear tu menú, según la temporada y tus preferencias." /></div>
        <div className="grid gap-5 lg:grid-cols-3">{menus.map((menu) => <MenuCard key={menu.title} {...menu} />)}</div>
        <p className="mt-6 text-center text-xs leading-relaxed opacity-65">Cuéntanos sobre alergias y preferencias alimentarias para revisar las opciones disponibles para tu evento.</p>
      </div>
    </section>
  );
}
