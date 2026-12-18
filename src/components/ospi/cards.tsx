import { ArrowUpRight, Croissant, Martini, Utensils } from "lucide-react";
import { ActionLink } from "./atoms";
import type { gallery, menus, services, steps } from "./content";

export function ServiceCard({ number, title, description }: (typeof services)[number]) {
  return (
    <a href="#contacto" className="ospi-service ospi-reveal">
      <span className="font-serif text-xl italic text-ospi-gold">{number}</span>
      <h3 className="font-serif leading-none">{title}</h3>
      <p className="max-w-md text-sm leading-relaxed text-ospi-cream/80">{description}</p>
      <span className="ospi-service-arrow"><ArrowUpRight size={24} strokeWidth={1.3} aria-hidden="true" /></span>
    </a>
  );
}

const menuIcons = { cocktail: Martini, dinner: Utensils, brunch: Croissant };

export function MenuCard({ title, tag, description, items, icon }: (typeof menus)[number]) {
  const Icon = menuIcons[icon];
  return (
    <article className="ospi-menu-card ospi-reveal">
      <Icon size={32} strokeWidth={1.15} className="text-ospi-gold" aria-hidden="true" />
      <span className="mt-6 text-[10px] uppercase tracking-[0.24em] text-ospi-gold">{tag}</span>
      <h3 className="mt-4 font-serif text-4xl leading-none">{title}</h3>
      <p className="mb-7 mt-5 text-sm leading-relaxed opacity-80">{description}</p>
      <ul className="mb-7 mt-auto space-y-3 border-t border-ospi-gold/25 pt-6">
        {items.map((item) => <li key={item} className="text-sm">{item}</li>)}
      </ul>
      <ActionLink href="#contacto" variant="text">Crear mi menú</ActionLink>
    </article>
  );
}

export function GalleryImage({ src, alt, caption, number, className, imageClassName }: (typeof gallery)[number]) {
  return (
    <figure className={className}>
      <div className={`ospi-frame ${imageClassName}`}>
        <img src={src} alt={alt} loading="lazy" width="1536" height="1024" />
      </div>
      <figcaption className="mt-4 flex justify-between gap-3 text-[10px] uppercase tracking-[0.2em] text-ospi-cream/80">
        <span>{caption}</span><span className="text-ospi-gold">{number}</span>
      </figcaption>
    </figure>
  );
}

export function ProcessStep({ number, title, description }: (typeof steps)[number]) {
  return (
    <li className="ospi-reveal grid grid-cols-[auto_1fr] gap-6 border-t border-ospi-gold/35 py-10 md:gap-10">
      <span className="font-serif text-3xl italic text-ospi-gold">{number}</span>
      <div>
        <h3 className="font-serif text-3xl md:text-4xl">{title}</h3>
        <p className="mt-4 max-w-md leading-relaxed text-ospi-cream/75">{description}</p>
      </div>
    </li>
  );
}
