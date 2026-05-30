import type { ReactNode } from "react";

type RoundCardProps = {
  children: ReactNode;
  className?: string;
};

export function RoundCard({ children, className = "" }: RoundCardProps) {
  return (
    <div
      className={`rounded-3xl border border-card-border bg-card p-6 shadow-sm shadow-amber-900/5 ${className}`}
    >
      {children}
    </div>
  );
}
