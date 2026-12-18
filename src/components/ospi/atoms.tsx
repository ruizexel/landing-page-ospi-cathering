import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

export function Brand({ className = "", ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a href="#inicio" aria-label="Ospina Catering, volver al inicio" className={`ospi-brand ${className}`} {...props}>
      <span className="ospi-mark" aria-hidden="true" />
      <span className="ospi-wordmark font-serif">Ospina<span className="font-clean">Catering</span></span>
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
      {children}<ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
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
    <div className={centered ? "ospi-centered" : "max-w-2xl"}>
      <p className="ospi-eyebrow">{eyebrow}</p>
      <h2 className="ospi-title mt-5">{title}<em className="block">{accent}</em></h2>
      {description && <p className="mt-6 max-w-xl text-sm leading-relaxed opacity-75">{description}</p>}
    </div>
  );
}
