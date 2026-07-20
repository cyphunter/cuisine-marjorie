import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brown-500 focus-visible:ring-offset-2 focus-visible:ring-offset-paper disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        // CTA principal, terracotta (#c36b4e)
        accent: "bg-brown-600 text-ivory hover:bg-brown-500",
        // sombre (océan) → terracotta au survol
        primary: "bg-noir-900 text-ivory hover:bg-brown-500",
        // contour discret sur fond clair
        outline: "bg-transparent text-noir-900 border border-noir-900/25 hover:border-noir-900",
        // contour clair sur fond sombre
        outlineLight:
          "bg-transparent text-ivory border border-ivory/35 hover:border-ivory focus-visible:ring-offset-noir-900",
        ghost: "text-noir-900 hover:bg-noir-900/[0.05]",
        link: "text-brown-700 underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-11 px-6 text-sm",
        lg: "h-14 px-8 text-[0.95rem]",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: { variant: "accent", size: "md" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp ref={ref} className={cn(buttonVariants({ variant, size }), className)} {...props} />
    );
  },
);
Button.displayName = "Button";

export { buttonVariants };
