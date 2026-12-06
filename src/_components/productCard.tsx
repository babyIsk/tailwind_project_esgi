import { useState } from "react";
import Badge, { type BadgeVariant } from "./badge";
import Button from "./button";
import Rating from "./rating";
import { HeartIcon } from "./icons";

export type Product = {
  id: number;
  brand: string;
  name: string;
  format: string;
  rating: number;
  reviews: number;
  price: number;
  oldPrice?: number;
  badge: { label: string; variant: BadgeVariant };
  gender: "femme" | "homme" | "unisexe";
  image?: string;
};

const euro = (value: number) => `${value} €`;

/** Carte produit : toute la carte est cliquable (lien étiré sur le titre), sauf les boutons. */
export default function ProductCard({ product }: { product: Product }) {
  const [wished, setWished] = useState(false);
  const isSale = product.oldPrice !== undefined;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 ease-out focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-brand-500 hover:-translate-y-1 hover:border-stone-300 hover:shadow-lg">
      <div className="relative flex aspect-4/5 items-center justify-center overflow-hidden bg-stone-100">
        <div className="absolute top-3 left-3 z-20">
          <Badge variant={product.badge.variant}>{product.badge.label}</Badge>
        </div>
        <button
          type="button"
          aria-pressed={wished}
          aria-label={`Ajouter ${product.name} à mes envies`}
          onClick={() => setWished(!wished)}
          className={`absolute top-2 right-2 z-20 inline-flex size-11 cursor-pointer items-center justify-center rounded-full transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-500 active:scale-90 ${wished ? "text-brand-700" : "text-stone-900"}`}
        >
          <HeartIcon filled={wished} />
        </button>
        {product.image ? (
          <img
            src={product.image}
            alt={`Flacon ${product.name}, ${product.brand}`}
            className="size-full object-cover transition duration-500 ease-out group-hover:scale-106 group-hover:-rotate-2"
          />
        ) : (
          /* Emplacement d'image à remplir */
          <div className="m-6 flex flex-1 items-center justify-center self-stretch rounded-xl border-2 border-dashed border-stone-300 text-sm text-stone-600">
            Image à venir
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-stone-700 uppercase">
          {product.brand}
        </p>
        <h3 className="text-lg font-medium">
          <a
            href="#"
            className="transition-colors group-hover:text-brand-700 after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
          >
            {product.name}
          </a>
        </h3>
        <p className="text-sm text-stone-700">{product.format}</p>
        <Rating value={product.rating} reviews={product.reviews} />
        <div className="relative z-20 mt-auto flex items-center justify-between gap-2 pt-2.5">
          <p
            className={`text-xl font-semibold ${isSale ? "text-red-800" : ""}`}
          >
            {euro(product.price)}
            {isSale && (
              <span className="ml-1.5 text-sm font-normal text-stone-600 line-through">
                <span className="sr-only">au lieu de </span>
                {euro(product.oldPrice!)}
              </span>
            )}
          </p>
          <Button variant="secondary" size="sm">
            Ajouter<span className="sr-only"> {product.name} au panier</span>
          </Button>
        </div>
      </div>
    </article>
  );
}
