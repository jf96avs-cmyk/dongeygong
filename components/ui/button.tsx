import React from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  as?: "button" | "a";
  href?: string;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const variantStyles: Record<Variant, string> = {
  primary:
    "bg-[#2563EB] text-white " +
    "hover:bg-[#1D4ED8] active:bg-[#1E40AF] " +
    "shadow-[0_1px_2px_rgba(0,0,0,0.12),0_0_0_1px_rgba(37,99,235,0.3)] " +
    "hover:shadow-[0_4px_12px_rgba(37,99,235,0.35),0_1px_3px_rgba(0,0,0,0.12)]",
  secondary:
    "bg-white text-[#0F172A] " +
    "border border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] " +
    "shadow-[0_1px_2px_rgba(0,0,0,0.06)]",
  ghost:
    "bg-white/8 text-white " +
    "border border-white/25 hover:bg-white/14 hover:border-white/40 " +
    "backdrop-blur-sm",
  outline:
    "bg-transparent text-[#2563EB] " +
    "border border-[#2563EB]/70 hover:border-[#2563EB] hover:bg-[#EFF6FF]",
};

const sizeStyles: Record<Size, string> = {
  sm: "px-4 py-2 text-sm min-h-[36px]",
  md: "px-5 py-2.5 text-sm min-h-[40px]",
  lg: "px-7 py-3.5 text-[15px] min-h-[52px]",
};

export function Button({
  variant = "primary",
  size = "md",
  as = "button",
  href,
  fullWidth,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 font-semibold tracking-[-0.01em] rounded-xl " +
    "transition-all duration-200 ease-out " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 " +
    "disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none";

  const classes = [
    base,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (as === "a" && href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
