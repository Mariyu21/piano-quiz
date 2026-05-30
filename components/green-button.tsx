import Link from "next/link";
import type { ReactNode } from "react";

type GreenButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "solid" | "outline";
  className?: string;
  type?: "button" | "submit";
};

export function GreenButton({
  children,
  href,
  onClick,
  disabled = false,
  variant = "solid",
  className = "",
  type = "button",
}: GreenButtonProps) {
  const base =
    "flex min-h-14 w-full items-center justify-center rounded-full px-6 text-lg font-bold shadow-sm transition-transform active:scale-95 disabled:cursor-not-allowed disabled:opacity-50";
  const styles =
    variant === "solid"
      ? "bg-accent text-white shadow-accent/20 hover:bg-accent-hover"
      : "border-2 border-accent bg-transparent text-accent hover:bg-accent/10";

  const classes = `${base} ${styles} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
