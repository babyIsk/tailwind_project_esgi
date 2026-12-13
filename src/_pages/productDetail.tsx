import { useEffect } from "react";
import { useParams } from "react-router";
import { products } from "../_data/products";
import Breadcrumb from "../_components/breadcrumb";
import Button from "../_components/button";
import ProductCard from "../_components/productCard";
import ProductGallery from "../_components/productGallery";
import SectionTitle from "../_components/sectionTitle";

/* Conteneur commun (le même que sur la page d'accueil) */
const container = "mx-auto max-w-7xl px-4 md:px-6 lg:px-8";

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
      <section className={`${container} flex flex-col items-start gap-4 py-16 md:py-24`}>
        <h1 className="font-display text-4xl font-medium">Produit introuvable</h1>
        <p className="text-stone-700 dark:text-stone-300">Ce parfum n’existe pas ou n’est plus disponible.</p>
        <Button to="/">Retour à l’accueil</Button>
      </section>
    );
  }

  // "Vous aimerez aussi" : 4 autres produits que celui affiché
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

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

          {/* Colonne droite : infos produit (à coder) */}
          <div className="flex flex-col gap-6">
            <h1 className="font-display text-4xl font-medium md:text-5xl">{product.name}</h1>
          </div>
        </div>
      </div>

      {/* Vous aimerez aussi (même structure que la section Nouveautés de l'accueil) */}
      <section
        aria-labelledby="titre-aussi"
        className="border-y border-stone-200 bg-white py-12 dark:border-stone-700 dark:bg-stone-900 md:py-16 lg:py-20"
      >
        <div className={container}>
          <div id="titre-aussi" className="mb-8">
            <SectionTitle title="Vous aimerez aussi" eyebrow={""} />
          </div>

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
