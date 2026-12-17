import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "gold" | "navyOutline";
  size?: "default" | "sm" | "lg" | "xl";
}

export function buttonVariants({
  variant = "default",
  size = "default",
  className = "",
}: {
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
} = {}) {
  const variants: Record<NonNullable<ButtonProps["variant"]>, string> = {
    default: "bg-navy-900 text-white hover:bg-navy-800 shadow-sm",
    outline:
      "border-2 border-white/80 text-white hover:bg-white/10 hover:border-white",
    navyOutline:
      "border-2 border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white",
    ghost: "hover:bg-navy-50 text-navy-900",
    gold: "bg-gold-400 text-navy-900 hover:bg-gold-300 font-bold shadow-md shadow-gold-900/15",
  };

  const sizes: Record<NonNullable<ButtonProps["size"]>, string> = {
    default: "h-10 px-5 py-2 text-sm",
    sm: "h-9 rounded-md px-3.5 text-sm",
    lg: "h-12 rounded-lg px-7 text-base",
    xl: "h-14 rounded-lg px-8 text-lg",
  };

  return cn(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-semibold ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className
  );
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        className={buttonVariants({ variant, size, className })}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
