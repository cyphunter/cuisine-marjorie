import * as React from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  invalid?: boolean;
};

/**
 * Select natif minimaliste : soulignement seul, chevron discret, UI native
 * confortable en mobile, pas de dépendance Radix.
 */
export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, invalid, children, ...props }, ref) => {
    return (
      <div className="relative">
        <select
          ref={ref}
          aria-invalid={invalid || undefined}
          className={cn(
            "flex h-12 w-full appearance-none border-b border-noir-900/25 bg-transparent py-2 pl-0 pr-8 text-sm text-ink transition-colors duration-300 hover:border-noir-900/50 focus-visible:outline-none focus-visible:border-brown-600 disabled:cursor-not-allowed disabled:opacity-50",
            invalid && "border-error focus-visible:border-error",
            className,
          )}
          {...props}
        >
          {children}
        </select>
        <ChevronDown
          size={18}
          aria-hidden
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-stone-500"
        />
      </div>
    );
  },
);
Select.displayName = "Select";
