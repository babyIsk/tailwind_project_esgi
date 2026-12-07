import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "inverse";
type Size = "sm" | "md" | "lg";

const base = // les classes tailwind communes aux boutons
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border font-medium tracking-[0.08em] whitespace-nowrap uppercase transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-3 active:scale-97";

const variants: Record<Variant, string> = {
  // les classes tailwind qui different
  primary:
    "border-transparent bg-brand-700 text-white hover:bg-brand-800 hover:shadow-lg active:bg-brand-900 active:shadow-none focus-visible:outline-brand-500 dark:bg-brand-300 dark:text-brand-950 dark:hover:bg-brand-200 dark:active:bg-brand-400 dark:focus-visible:outline-brand-300",
  secondary:
    "border-stone-900 text-stone-900 hover:border-stone-900 hover:bg-stone-900 hover:text-white active:border-stone-700 active:bg-stone-700 focus-visible:outline-brand-500 dark:border-stone-100 dark:text-stone-100 dark:hover:border-stone-100 dark:hover:bg-stone-100 dark:hover:text-stone-900 dark:active:border-stone-300 dark:active:bg-stone-300 dark:focus-visible:outline-brand-300",
  inverse:
    "border-transparent bg-white text-brand-700 hover:bg-stone-100 active:bg-stone-200 focus-visible:outline-white dark:bg-brand-950 dark:text-brand-300 dark:hover:bg-stone-900 dark:active:bg-stone-800 dark:focus-visible:outline-brand-950",
};

const sizes: Record<Size, string> = {
  sm: "min-h-11 px-4 py-2 text-xs",
  md: "min-h-11 px-6 py-3 text-sm",
  lg: "min-h-13 px-8 py-3.5 text-base",
};

type ButtonProps = {
  children: ReactNode;
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
};

/** Bouton du site, toujours rendu comme un lien <a>. */
export default function Button({
  children,
  href,
  variant = "primary",
  size = "md",
  className = "",
}: ButtonProps) {
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </a>
  );
}
