import type { ReactNode } from "react";

export type BadgeVariant = "dark" | "new" | "sale" | "gold";

const variants: Record<BadgeVariant, string> = {
  dark: "bg-stone-900 text-white",
  new: "bg-brand-100 text-brand-800",
  sale: "bg-red-800 text-white",
  gold: "bg-gold-200 text-gold-800",
};

export default function Badge({
  children,
  variant = "dark",
}: {
  children: ReactNode;
  variant?: BadgeVariant;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px]/4 font-semibold tracking-widest whitespace-nowrap uppercase ${variants[variant]}`}
    >
      {children}
    </span>
  );
}
