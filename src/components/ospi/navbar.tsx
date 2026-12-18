import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Brand } from "./atoms";
import { navigation } from "./content";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");

  useEffect(() => {
    const sections = navigation.map(({ id }) => document.getElementById(id));
    const onScroll = () => {
      setSolid(window.scrollY > 24);
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const visible = sections.filter((section) => section && section.getBoundingClientRect().top <= window.innerHeight * 0.35);
      setActive(atEnd ? "contacto" : visible[visible.length - 1]?.id ?? "inicio");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        document.getElementById("ospi-menu-toggle")?.focus();
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const links = navigation.map(({ id, label }) => (
    <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined} onClick={() => setOpen(false)}>
      {label}
    </a>
  ));

  return (
    <header className={`ospi-header ${solid || open ? "is-solid" : ""}`}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <div className="ospi-container ospi-header-inner">
        <Brand onClick={() => setOpen(false)} />
        <nav className="ospi-nav" aria-label="Navegación principal">{links}</nav>
        <a href="#contacto" className="ospi-quote" onClick={() => setOpen(false)}>
          Cotizar evento <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
        </a>
        <button
          id="ospi-menu-toggle"
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="ospi-menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <nav id="ospi-menu" aria-label="Navegación móvil" hidden={!open}>{links}</nav>
      <div className="ospi-progress" aria-hidden="true" />
    </header>
  );
}
