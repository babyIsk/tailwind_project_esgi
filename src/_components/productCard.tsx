import { Link } from "react-router";
import Badge, { type BadgeVariant } from "./badge";
import Button from "./button";
import Rating from "./rating";
import { HeartIcon } from "./icons";

export type Product = {
  id: number;
  brand: string;
  name: string;
  format: string;
  rating: string;
  reviews: number;
  price: number;
  badge: { label: string; variant: BadgeVariant };
  image: string;
};

const euro = (value: number) => `${value} €`;

/** Carte produit : toute la carte est cliquable (lien étiré sur le titre), sauf les boutons. */
export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white transition duration-300 ease-out focus-within:outline-2 focus-within:outline-offset-3 focus-within:outline-brand-500 hover:-translate-y-1 hover:shadow-lg dark:border-stone-700 dark:bg-stone-900 dark:focus-within:outline-brand-300">
      <div className="relative aspect-4/5 overflow-hidden">
        <div className="absolute top-3 left-3 z-20">
          <Badge text={product.badge.label} variant={product.badge.variant} />
        </div>

        <span className="absolute top-3 right-3 z-20 inline-flex size-7 md:size-10 cursor-pointer items-center justify-center rounded-full bg-white text-stone-900 dark:bg-stone-900 dark:text-stone-100">
          <HeartIcon />
        </span>
        
        <img
          src={product.image}
          alt={`Flacon ${product.name}, ${product.brand}`}
          className="size-full object-cover transition duration-500 group-hover:scale-105 group-hover:-rotate-2"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3.5 md:p-5">
        <p className="text-xs font-semibold tracking-[0.14em] text-stone-700 uppercase dark:text-stone-300">
          {product.brand}
        </p>
        <h3 className="text-base font-medium md:text-lg">
          <Link
            to={`/produit/${product.id}`}
            className="transition-colors group-hover:text-brand-700 focus-visible:outline-none dark:group-hover:text-brand-300"
          >
            {product.name}
          </Link>
        </h3>
        <p className="text-sm text-stone-700 dark:text-stone-300">{product.format}</p>
        <Rating value={product.rating} reviews={product.reviews} />

        <div className="relative z-20 mt-auto flex flex-wrap items-center justify-between gap-2 pt-2.5">
          <p className="text-lg font-semibold md:text-xl">{euro(product.price)}</p>
          <Button href="#" variant="secondary" size="sm">
            Ajouter
          </Button>
        </div>
        
      </div>
    </article>
  );
}
