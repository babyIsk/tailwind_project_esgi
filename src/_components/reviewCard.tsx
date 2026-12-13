import type { Product } from "../_data/products";
import Badge from "./badge";
import Stars from "./stars";

type ReviewCardProps = {
  review: Product["feedback"][number]; // un avis du tableau feedback d'un produit
};

/* Carte d'un avis client : étoiles, badge "Achat vérifié", titre, commentaire, auteur. */
export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="flex flex-col gap-2 rounded-2xl border border-stone-200 p-6 dark:border-stone-700">
      <div className="flex items-center justify-between gap-3">
        <Stars rating={review.rating} />
        <span className="sr-only">Note {review.rating} sur 5.</span>
        <Badge text="Achat vérifié" variant="success" />
      </div>
      <h3 className="text-lg font-medium">{review.commentTitle}</h3>
      <p className="text-stone-700 dark:text-stone-300">{review.comment}</p>
      <p className="text-sm text-stone-600 dark:text-stone-400">
        {review.user}
      </p>
    </article>
  );
}
