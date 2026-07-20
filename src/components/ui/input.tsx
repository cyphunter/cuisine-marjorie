import * as React from "react";
import { cn } from "@/lib/utils";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
};

/**
 * Champ minimaliste : pas de boîte, un simple soulignement qui passe à l'or
 * au focus. `outline-none` est volontaire, le focus reste matérialisé par la
 * couleur du filet (border-b).
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, invalid, type = "text", ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          "flex h-12 w-full border-b border-noir-900/25 bg-transparent px-0 py-2 text-sm text-ink transition-colors duration-300 placeholder:text-stone-400 hover:border-noir-900/50 focus-visible:outline-none focus-visible:border-brown-600 disabled:cursor-not-allowed disabled:opacity-50",
          invalid && "border-error focus-visible:border-error",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";
