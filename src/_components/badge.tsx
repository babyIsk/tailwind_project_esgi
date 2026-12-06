export type BadgeVariant = "dark" | "new" | "sale" | "gold";

// Les couleurs de chaque type de badge
const variants = {
  dark: "bg-stone-900 text-white",
  new: "bg-brand-100 text-brand-800",
  sale: "bg-red-800 text-white",
  gold: "bg-gold-200 text-gold-800",
};

type BadgeProps = {
  text: string;
  variant: BadgeVariant;
};

/* Petite étiquette en capitales : « Nouveau », « −20 % »… */
export default function Badge({ text, variant }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-[11px]/4 font-semibold tracking-widest whitespace-nowrap uppercase ${variants[variant]}`}
    >
      {text}
    </span>
  );
}
