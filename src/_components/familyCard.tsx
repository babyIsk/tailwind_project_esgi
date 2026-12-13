type FamilyCardProps = { name: string; notes: string; gradient: string };

/** Carte cliquable d'une famille olfactive. */
export default function FamilyCard({ name, notes, gradient }: FamilyCardProps) {
  return (
    <a
      href="#"
      className="group flex w-40 shrink-0 snap-start flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-5 text-stone-900 transition duration-300 hover:-translate-y-1 hover:border-brand-700 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-500 active:translate-y-0 md:w-auto dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:hover:border-brand-300 dark:focus-visible:outline-brand-300"
    >
      <span className={`size-12 rounded-full ${gradient}`} />
      <span className="font-display text-2xl font-semibold transition-colors group-hover:text-brand-700 dark:group-hover:text-brand-300">
        {name}
      </span>
      <span className="text-sm text-stone-700 dark:text-stone-300">
        {notes}
      </span>
    </a>
  );
}
