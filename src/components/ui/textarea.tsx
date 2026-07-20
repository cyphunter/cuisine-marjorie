import * as React from "react";
import { cn } from "@/lib/utils";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
};

/**
 * Zone de texte minimaliste : même traitement que Input, soulignement seul.
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, invalid, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(
          "flex min-h-[140px] w-full border-b border-noir-900/25 bg-transparent px-0 py-2 text-sm text-ink transition-colors duration-300 placeholder:text-stone-400 hover:border-noir-900/50 focus-visible:outline-none focus-visible:border-brown-600 disabled:cursor-not-allowed disabled:opacity-50",
          invalid && "border-error focus-visible:border-error",
          className,
        )}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";
