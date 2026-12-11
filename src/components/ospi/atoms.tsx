import type { AnchorHTMLAttributes, ImgHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function Logo({ className = "", alt = "Ospina Catering", ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  return <img src="/Gemini_Generated_Image_91axbm91axbm91ax.png" alt={alt} width="720" height="600" className={`ospi-logo ${className}`} {...props} />;
}

export function Brand({ className = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href="#inicio" aria-label="Ospina Catering, volver al inicio" className={`ospi-brand ${className}`} {...props}>
      <Logo alt="" width="72" height="60" className="ospi-brand-mark" />
      <span className="flex flex-col gap-1">
        <span className="font-serif text-2xl leading-none tracking-[0.07em]">Ospina</span>
        <span className="text-[8px] uppercase tracking-[0.36em] text-ospi-gold">Catering & eventos</span>
      </span>
    </a>
  );
}

interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  variant?: "filled" | "text";
}

export function ActionLink({ children, variant = "filled", className = "", ...props }: ActionLinkProps) {
  return (
    <a className={`${variant === "filled" ? "ospi-button" : "ospi-text-link"} ${className}`} {...props}>
      {children}<ArrowUpRight size={17} aria-hidden="true" />
    </a>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  accent: string;
  centered?: boolean;
  description?: string;
}

export function SectionHeading({ eyebrow, title, accent, centered = false, description }: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-xl text-center" : "max-w-2xl"}>
      <p className="ospi-eyebrow">{eyebrow}</p>
      <h2 className="ospi-title mt-5">{title}<em className="block">{accent}</em></h2>
      {description && <p className="mt-6 max-w-xl text-sm leading-relaxed opacity-75">{description}</p>}
    </div>
  );
}
