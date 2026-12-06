type FamilyCardProps = { name: string; notes: string; gradient: string };

/** Carte cliquable d'une famille olfactive. `gradient` = classes bg-linear-* Tailwind. */
export default function FamilyCard({ name, notes, gradient }: FamilyCardProps) {
  return (
    <a
      href="#"
      className="group flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-5 text-stone-900 transition duration-300 hover:-translate-y-1 hover:border-brand-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-500 active:translate-y-0"
    >
      <span className={`size-12 rounded-full ${gradient}`} aria-hidden="true" />
      <span className="font-display text-2xl font-semibold transition-colors group-hover:text-brand-700">
        {name}
      </span>
      <span className="text-sm text-stone-700">{notes}</span>
    </a>
  );
}
