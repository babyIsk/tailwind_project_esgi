import { StarIcon } from "./icons";

type RatingProps = {
  value: string; // ex. "4,8"
  reviews: number;
};

/* 5 étoiles dorées + la note et le nombre d'avis. */
export default function Rating({ value, reviews }: RatingProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-sm">
      <span className="inline-flex gap-0.5 text-gold-600 dark:text-gold-400">
        <StarIcon />
        <StarIcon />
        <StarIcon />
        <StarIcon />
        <StarIcon />
      </span>
      <span aria-hidden="true">{value}</span>
      <span className="text-stone-600 dark:text-stone-400">({reviews} avis)</span>
    </div>
  );
}

// on affiche value qui est la note
// et reviews qui est le nombre d'avis
