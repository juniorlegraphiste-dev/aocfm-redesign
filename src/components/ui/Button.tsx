import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "gold" | "light" | "outline" | "outlineLight";

const variants: Record<Variant, string> = {
  primary: "bg-deep text-ivory hover:bg-night border border-transparent",
  gold: "bg-champagne text-night hover:bg-ivory border border-transparent",
  light: "bg-ivory text-night hover:bg-champagne border border-transparent",
  outline: "border border-night/30 text-night hover:bg-night hover:text-ivory hover:border-night",
  outlineLight: "border border-ivory/50 text-ivory hover:bg-ivory hover:text-night hover:border-ivory",
};

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  variant?: Variant;
  className?: string;
  disabled?: boolean;
  arrow?: boolean;
  size?: "md" | "sm";
}

export function Button({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  className,
  disabled,
  arrow = true,
  size = "md",
}: ButtonProps) {
  const cls = cn(
    "group relative inline-flex items-center justify-center gap-2.5 rounded-full font-semibold tracking-[0.01em]",
    "transition-all duration-300 ease-out active:scale-[0.97] hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none",
    size === "md" ? "px-7 py-3.5 text-[0.95rem]" : "px-5 py-2.5 text-sm",
    variants[variant],
    className,
  );
  const external = href && /^https?:|^mailto:/.test(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <Icon
          aria-hidden
          className="size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-px"
        />
      )}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {inner}
    </button>
  );
}

/** Lien éditorial souligné, avec flèche. */
export function TextLink({
  to,
  href,
  children,
  light = false,
  className,
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  light?: boolean;
  className?: string;
}) {
  const cls = cn(
    "group inline-flex items-center gap-2 border-b pb-1 text-[0.95rem] font-semibold transition-colors duration-300",
    light
      ? "border-champagne/60 text-ivory hover:border-champagne hover:text-champagne"
      : "border-night/30 text-night hover:border-champagne-dark hover:text-champagne-dark",
    className,
  );
  const inner = (
    <>
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );
  return to ? (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  ) : (
    <a
      href={href}
      className={cls}
      {...(href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {inner}
    </a>
  );
}
