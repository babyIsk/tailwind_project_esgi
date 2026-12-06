import { StarIcon } from "./icons";

type RatingProps = { value: number; reviews: number; compact?: boolean };

/** Étoiles + note. La note est lue par les lecteurs d'écran via le texte sr-only. */
export default function Rating({
  value,
  reviews,
  compact = false,
}: RatingProps) {
  const label = value.toLocaleString("fr-FR", { minimumFractionDigits: 1 });

  return (
    <div
      className={`flex items-center gap-1.5 ${compact ? "text-xs" : "text-sm"}`}
    >
      <span className="inline-flex gap-0.5 text-gold-600" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => (
          <StarIcon
            key={star}
            className={`${compact ? "size-3" : "size-4"} ${star > Math.round(value) ? "opacity-30" : ""}`}
          />
        ))}
      </span>
      {compact ? (
        <span>
          {label} · {reviews} avis
        </span>
      ) : (
        <>
          <span className="sr-only">Note {label} sur 5,</span>
          <span aria-hidden="true">{label}</span>
          <span className="text-stone-600">({reviews} avis)</span>
        </>
      )}
    </div>
  );
}
