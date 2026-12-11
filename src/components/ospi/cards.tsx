import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { ActionLink } from "./atoms";
import type { gallery, menus, services, steps } from "./content";

export function ServiceCard({ number, title, description, detail }: (typeof services)[number]) {
  return (
    <a href="#contacto" className="ospi-service group border-b border-ospi-gold/35 py-9 md:px-8 md:first:pl-0 md:last:pr-0">
      <div className="flex items-center justify-between">
        <span className="font-serif text-xl text-ospi-gold">{number}</span>
        <ArrowUpRight size={22} strokeWidth={1} aria-hidden="true" className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
      </div>
      <p className="mb-4 mt-12 text-[9px] uppercase tracking-[0.24em] text-ospi-gold">{detail}</p>
      <h3 className="font-serif text-4xl leading-none">{title}</h3>
      <p className="mt-6 max-w-sm text-sm leading-relaxed text-ospi-cream/75">{description}</p>
    </a>
  );
}

export function MenuCard({ title, tag, description, items, featured }: (typeof menus)[number]) {
  return (
    <article className={`flex flex-col border p-8 md:p-10 ${featured ? "border-ospi-gold/50 bg-ospi-red text-ospi-cream" : "border-ospi-gold/20 bg-ospi-red-deep/40"}`}>
      <span className="text-[10px] uppercase tracking-[0.25em] text-ospi-gold">{tag}</span>
      <h3 className="mt-8 font-serif text-4xl leading-none">{title}</h3>
      <p className="mb-8 mt-6 text-sm leading-relaxed opacity-80">{description}</p>
      <ul className="mb-10 mt-auto space-y-3 border-t border-current pt-6">
        {items.map((item) => <li key={item} className="flex items-center gap-3 text-sm"><span aria-hidden="true" className="h-1 w-1 rounded-full bg-current" />{item}</li>)}
      </ul>
      <ActionLink href="#contacto" variant="text" className="justify-between !text-inherit">Crear mi menú</ActionLink>
    </article>
  );
}

export function GalleryImage({ src, alt, caption, number, className, imageClassName }: (typeof gallery)[number]) {
  return (
    <figure className={`group ${className}`}>
      <div className="overflow-hidden">
        <img src={src} alt={alt} loading="lazy" width="1536" height="1024" className={`${imageClassName} w-full object-cover transition-transform duration-700 group-hover:scale-105`} />
      </div>
      <figcaption className="mt-4 flex justify-between gap-3 text-[10px] uppercase tracking-[0.2em] text-ospi-cream/65"><span>{caption}</span><span>{number}</span></figcaption>
    </figure>
  );
}

export function ProcessStep({ number, title, description }: (typeof steps)[number]) {
  return (
    <li className="border-t border-ospi-gold/35 pt-6">
      <div className="flex justify-between text-ospi-gold"><span className="text-xs tracking-widest">{number}</span><ArrowDownRight size={20} strokeWidth={1} aria-hidden="true" /></div>
      <h3 className="mt-8 font-serif text-3xl">{title}</h3>
      <p className="mt-4 max-w-xs text-sm leading-relaxed text-ospi-cream/75">{description}</p>
    </li>
  );
}
