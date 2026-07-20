import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type StaggerProps = {
  children: ReactNode;
  className?: string;
  /** Conservés pour compat d'API, sans effet en mode scroll-driven CSS. */
  stagger?: number;
  delayChildren?: number;
};

/**
 * Conteneur de reveal « staggered », désormais 100 % CSS. Chaque enfant
 * (`StaggerItem`) se révèle au fil de son entrée dans le viewport via
 * `animation-timeline: view()`. Visible par défaut (no-JS / sans support).
 */
export function StaggerReveal({ children, className }: StaggerProps) {
  return <div className={className}>{children}</div>;
}

type StaggerItemProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
};

export function StaggerItem({ children, className, as = "div" }: StaggerItemProps) {
  const Tag = as;
  return <Tag className={cn("reveal-up", className)}>{children}</Tag>;
}
