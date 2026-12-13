import { useEffect } from "react";
import { useParams } from "react-router";
import { products } from "../_data/products";
import Accordion from "../_components/accordion";
import Breadcrumb from "../_components/breadcrumb";
import Button from "../_components/button";
import ProductCard from "../_components/productCard";
import ProductGallery from "../_components/productGallery";
import ReviewCard from "../_components/reviewCard";
import SectionTitle from "../_components/sectionTitle";
import SizeSelector from "../_components/sizeSelector";
import Stars from "../_components/stars";
import {
  BagIcon,
  GiftIcon,
  HeartIcon,
  ReturnIcon,
  TruckIcon,
} from "../_components/icons";

/* Conteneur commun (le même que sur la page d'accueil) */
const container = "mx-auto max-w-7xl px-4 md:px-6 lg:px-8";

// les avantages sous le bouton "Ajouter au panier". A afficher avec perks.map
const perks = [
  { text: "Livraison offerte dès 60 € · reçue sous 48 h", icon: <TruckIcon /> },
  { text: "2 échantillons au choix offerts", icon: <GiftIcon /> },
  { text: "Retours gratuits sous 30 jours", icon: <ReturnIcon /> },
];

// répartition des notes dans la section avis (factice, la même pour tous les produits)
const ratingBars = [
  { stars: 5, percent: 78 },
  { stars: 4, percent: 15 },
  { stars: 3, percent: 4 },
  { stars: 2, percent: 2 },
  { stars: 1, percent: 1 },
];

// classes communes aux petits boutons ronds (quantité, favori)
const roundBtn =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full text-stone-900 transition hover:bg-stone-200 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:text-stone-100 dark:hover:bg-stone-800 dark:focus-visible:outline-brand-300";

export default function ProductDetail() {
  // Récupère l'id présent dans l'URL : /produit/:id
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  // En arrivant sur la page (ou en passant d'un produit à un autre), on revient en haut.
  // "instant" : sinon le scroll-behavior: smooth du html fait défiler toute la page.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  // Id inconnu dans l'URL (ex. /produit/999)
  if (!product) {
    return (
      <section
        className={`${container} flex flex-col items-start gap-4 py-16 md:py-24`}
      >
        <h1 className="font-display text-4xl font-medium">
          Produit introuvable
        </h1>
        <p className="text-stone-700 dark:text-stone-300">
          Ce parfum n’existe pas ou n’est plus disponible.
        </p>
        <Button to="/">Retour à l’accueil</Button>
      </section>
    );
  }

  // "Vous aimerez aussi" : 4 autres produits que celui affiché
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  // contenance cochée par défaut (la 2e) : c'est son prix qu'on affiche
  const defaultSize = product.bottleSizes[1];

  // les 3 lignes de l'accordéon "Notes olfactives". A afficher avec notes.map
  const notes = [
    { title: "Tête", time: "les 15 premières minutes", list: product.topNotes },
    { title: "Cœur", time: "de 15 min à 3 h", list: product.heartNotes },
    { title: "Fond", time: "jusqu’à 8 h", list: product.baseNotes },
  ];

  return (
    <div className="bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">
      <div className={`${container} pt-6 pb-12 md:pt-8 md:pb-16 lg:pb-20`}>
        <Breadcrumb items={["Accueil", "Parfums", product.name]} />

        {/* Mobile et tablette : 1 colonne (galerie au-dessus). Desktop : 2 colonnes */}
        <div className="mt-6 grid grid-cols-1 items-start gap-8 md:mt-8 md:gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Colonne gauche : reste collée sous la navbar pendant le scroll (desktop seulement) */}
          <div className="lg:sticky lg:top-36">
            {/* key : on repart de la 1re image quand on change de produit */}
            <ProductGallery
              key={product.id}
              images={product.galery}
              name={product.name}
              brand={product.brand}
              badge={product.badge}
            />
          </div>

          {/* Colonne droite : infos produit */}
          <div className="flex flex-col gap-6">
            {/* Marque, nom, type et famille, note */}
            <div className="flex flex-col gap-2">
              <a
                href="#"
                className="self-start text-xs font-semibold tracking-widest text-brand-700 uppercase hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:text-brand-300 dark:focus-visible:outline-brand-300"
              >
                {product.brand}
              </a>
              <h1 className="font-display text-4xl font-medium md:text-5xl">
                {product.name}
              </h1>
              {/* format = "Eau de parfum · 50 ml" : on ne garde que la partie avant le " · " */}
              <p className="text-stone-700 dark:text-stone-300">
                {product.format.split(" · ")[0]} · Famille{" "}
                {product.family.toLowerCase()}
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Stars rating={5} />
                <span className="sr-only">Note {product.rating} sur 5.</span>
                <span aria-hidden="true" className="font-semibold">
                  {product.rating}
                </span>
                <a
                  href="#avis"
                  className="text-stone-700 underline underline-offset-4 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 dark:text-stone-300 dark:hover:text-brand-300 dark:focus-visible:outline-brand-300"
                >
                  {product.reviews} avis
                </a>
              </div>
            </div>

            <p className="text-3xl font-semibold">{defaultSize.price} €</p>

            <p className="text-lg text-stone-700 dark:text-stone-300">
              {product.description}
            </p>

            <SizeSelector sizes={product.bottleSizes} />

            {/* Quantité + Ajouter au panier + favori (factices) */}
            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Quantité"
                className="flex items-center rounded-full border border-stone-500"
              >
                <button
                  type="button"
                  aria-label="Diminuer la quantité"
                  className={roundBtn}
                >
                  −
                </button>
                <span className="w-6 text-center font-medium">1</span>
                <button
                  type="button"
                  aria-label="Augmenter la quantité"
                  className={roundBtn}
                >
                  +
                </button>
              </div>

              {/* mobile : le bouton passe sur sa propre ligne (order-last + w-full), quantité et cœur restent ensemble au-dessus */}
              <Button
                href="#"
                size="lg"
                className="order-last w-full sm:order-none sm:w-auto sm:flex-1"
              >
                <BagIcon /> Ajouter au panier · {defaultSize.price} €
              </Button>

              <button
                type="button"
                aria-label={`Ajouter ${product.name} à mes envies`}
                className={`${roundBtn} ml-auto border border-stone-500 sm:ml-0`}
              >
                <HeartIcon />
              </button>
            </div>

            <p className="flex items-center gap-2 text-sm font-medium text-emerald-800 dark:text-emerald-400">
              <span
                aria-hidden="true"
                className="size-2 rounded-full bg-emerald-800 dark:bg-emerald-400"
              />
              En stock — expédié sous 24 h
            </p>

            <ul className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-5 text-sm dark:border-stone-700 dark:bg-stone-900">
              {perks.map(({ text, icon }) => (
                <li key={text} className="flex items-center gap-3">
                  <span className="text-brand-700 dark:text-brand-300">
                    {icon}
                  </span>
                  {text}
                </li>
              ))}
            </ul>

            {/* Accordéons (Notes, Composition, Conseils) */}
            <div className="border-b border-stone-200 dark:border-stone-700">
              <Accordion title="Notes olfactives">
                {notes.map(({ title, time, list }) => (
                  <div
                    key={title}
                    className="grid grid-cols-[90px_1fr] gap-3 border-t border-stone-200 py-3 md:grid-cols-[110px_1fr] dark:border-stone-700"
                  >
                    <p className="flex flex-col">
                      <span className="font-medium">{title}</span>
                      <span className="text-xs text-stone-600 dark:text-stone-400">
                        {time}
                      </span>
                    </p>
                    <ul className="flex flex-wrap items-start gap-2">
                      {list.map((note) => (
                        <li
                          key={note}
                          className="rounded-full border border-stone-300 bg-stone-100 px-3 py-1 text-sm dark:border-stone-600 dark:bg-stone-800"
                        >
                          {note}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </Accordion>

              <Accordion title="Composition">
                <p className="text-stone-700 dark:text-stone-300">
                  Alcohol, Parfum (Fragrance), Aqua (Water), Limonene, Linalool,
                  Coumarin.
                </p>
              </Accordion>

              <Accordion title="Conseils d’utilisation">
                <p className="text-stone-700 dark:text-stone-300">
                  Vaporiser à 15 cm sur les zones de pulsation (poignets, cou).
                  Ne pas frotter pour préserver les notes de tête.
                </p>
              </Accordion>
            </div>
          </div>
        </div>
      </div>

      {/* Avis clients */}
      <section
        id="avis"
        aria-labelledby="titre-avis"
        className="scroll-mt-32 border-y border-stone-200 bg-white py-12 md:py-16 lg:py-20 dark:border-stone-700 dark:bg-stone-900"
      >
        <div className={container}>
          <div id="titre-avis" className="mb-8">
            <SectionTitle title="Avis clients" eyebrow="Ils l'ont adopté" />
          </div>

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Résumé : note moyenne + répartition */}
            <div className="flex flex-col gap-5 rounded-2xl border border-stone-200 bg-stone-50 p-6 md:p-7 dark:border-stone-700 dark:bg-stone-950">
              <div className="flex items-center gap-4">
                <p className="font-display text-6xl font-medium">
                  {product.rating}
                </p>
                <div className="flex flex-col gap-1">
                  <Stars rating={5} />
                  <p className="text-sm text-stone-700 dark:text-stone-300">
                    Basé sur {product.reviews} avis vérifiés
                  </p>
                </div>
              </div>

              <ul
                aria-label="Répartition des notes"
                className="flex flex-col gap-2 text-sm"
              >
                {ratingBars.map(({ stars, percent }) => (
                  <li key={stars} className="flex items-center gap-3">
                    <span className="w-16 shrink-0">
                      {stars} étoile{stars > 1 ? "s" : ""}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 flex-1 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-700"
                    >
                      {/* largeur en % : elle vient des données, donc en style et pas en classe */}
                      <span
                        className="block h-full rounded-full bg-gold-600 dark:bg-gold-400"
                        style={{ width: `${percent}%` }}
                      />
                    </span>
                    <span className="w-10 shrink-0 text-right text-stone-700 dark:text-stone-300">
                      {percent} %
                    </span>
                  </li>
                ))}
              </ul>

              <Button href="#" variant="secondary">
                Rédiger un avis
              </Button>
            </div>

            {/* Liste des avis */}
            <div className="flex flex-col gap-4">
              {product.feedback.map((f) => (
                <ReviewCard key={f.user} review={f} />
              ))}

              <Button href="#" variant="secondary" className="self-start">
                Voir les {product.reviews} avis
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Vous aimerez aussi (même structure que la section Nouveautés de l'accueil) */}
      <section
        aria-labelledby="titre-aussi"
        className="py-12 md:py-16 lg:py-20"
      >
        <div className={container}>
          <h2
            id="titre-aussi"
            className="mb-8 font-display text-3xl font-medium lg:text-4xl"
          >
            Vous aimerez aussi
          </h2>

          <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
