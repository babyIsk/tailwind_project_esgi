export type BadgeVariant = "dark" | "new" | "gold";

// Les couleurs de chaque type de badge
const variants = {
  dark: "bg-stone-900 text-white",
  new: "bg-brand-100 text-brand-800",
  gold: "bg-gold-200 text-gold-800",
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
