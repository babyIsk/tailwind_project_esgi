import { StarIcon } from "./icons";

type StarsProps = {
  rating: number; // nombre d'étoiles dorées (de 0 à 5)
};

/* 5 étoiles : les "rating" premières sont dorées, les autres grisées.
   aria-hidden : purement décoratif, la note est écrite en texte à côté (sr-only ou visible). */
export default function Stars({ rating }: StarsProps) {
  return (
    <span className="inline-flex gap-0.5" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={
            n <= rating
              ? "text-gold-600 dark:text-gold-400"
              : "text-stone-300 dark:text-stone-600"
          }
        >
          <StarIcon />
        </span>
      ))}
    </span>
  );
}
