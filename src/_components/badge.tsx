export type BadgeVariant = "dark" | "new" | "gold" | "success";

// Les couleurs de chaque type de badge
const variants = {
  dark: "bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900",
  new: "bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100",
  gold: "bg-gold-200 text-gold-800 dark:bg-gold-900 dark:text-gold-300",
  success:
    "bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400", // ex. "Achat vérifié"
};

type BadgeProps = {
  text: string; // le texte à afficher
  variant: BadgeVariant; // la couleur du badge, soir dark, soit prune, soit gold
};

export default function Badge({ text, variant }: BadgeProps) {
  return (
    <span
      className={`inline-block rounded-full px-2.5 py-1 text-[11px]/4 font-semibold tracking-widest whitespace-nowrap uppercase ${variants[variant]}`}
    >
      {text}
    </span>
  );
}
