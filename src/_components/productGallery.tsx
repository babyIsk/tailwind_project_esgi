import { useState } from "react";
import Badge, { type BadgeVariant } from "./badge";
import { isCutout } from "../_data/products";

type ProductGalleryProps = {
  images: string[];
  name: string; // nom du parfum, pour les textes alternatifs
  brand: string;
  badge: { label: string; variant: BadgeVariant };
};

// un fond différent par image (comme sur la maquette), visible derrière les flacons détourés
const backgrounds = [
  "bg-stone-100 dark:bg-stone-800",
  "bg-brand-100 dark:bg-brand-900",
  "bg-gold-200 dark:bg-gold-900",
  "bg-stone-200 dark:bg-stone-700",
];

// photo = remplit le cadre ; flacon détouré (.png) = entier, centré sur le fond coloré
const fit = (src: string) =>
  isCutout(src) ? "object-contain p-6 md:p-10" : "object-cover";

/** Grande image + miniatures. Cliquer sur une miniature change la grande image. */
export default function ProductGallery({
  images,
  name,
  brand,
  badge,
}: ProductGalleryProps) {
  const [current, setCurrent] = useState(0); // index de l'image affichée en grand

  return (
    <div className="flex flex-col gap-3">
      {/* Mobile et tablette : la hauteur est limitée à celle de l'écran (100svh) moins la navbar,
          le fil d'Ariane et les miniatures (21rem), pour voir les miniatures sans scroller.
          min-h-60 : garde une taille correcte sur un téléphone en paysage. Desktop : carré. */}
      <div
        className={`relative aspect-square max-h-[calc(100svh-21rem)] min-h-60 overflow-hidden rounded-3xl lg:max-h-none ${backgrounds[current % backgrounds.length]}`}
      >
        <div className="absolute top-4 left-4 z-10">
          <Badge text={badge.label} variant={badge.variant} />
        </div>

        {/* key : React recrée l'image à chaque changement, ce qui relance le fondu */}
        <img
          key={current}
          src={images[current]}
          alt={`${name} de ${brand}, vue ${current + 1} sur ${images.length}`}
          className={`size-full motion-safe:animate-fade-in ${fit(images[current])}`}
        />
      </div>

      {/* Tablette : rangée de miniatures moins large pour qu'elles restent petites */}
      <ul className="grid grid-cols-4 gap-2 md:max-w-sm md:gap-3 lg:max-w-none">
        {images.map((src, index) => {
          const selected = index === current;
          return (
            <li key={index}>
              <button
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`Voir l’image ${index + 1} sur ${images.length}`}
                aria-current={selected}
                className={`block aspect-square w-full cursor-pointer overflow-hidden rounded-xl border transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 active:scale-95 md:rounded-2xl dark:focus-visible:outline-brand-300 ${backgrounds[index % backgrounds.length]} ${
                  selected
                    ? "border-brand-700 ring-1 ring-brand-700 dark:border-brand-300 dark:ring-brand-300"
                    : "border-stone-200 hover:border-stone-500 hover:opacity-90 dark:border-stone-700 dark:hover:border-stone-400"
                }`}
              >
                {/* alt vide : le bouton a déjà son aria-label */}
                <img
                  src={src}
                  alt=""
                  className={`size-full ${isCutout(src) ? "object-contain p-2" : "object-cover"}`}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
