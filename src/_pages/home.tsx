import Button from "../_components/button";
import FamilyCard from "../_components/familyCard";
import ProductCard, { type Product } from "../_components/productCard";
import Rating from "../_components/rating";
import SectionTitle from "../_components/sectionTitle";
import {
  ArrowRightIcon,
  GiftIcon,
  LockIcon,
  ReturnIcon,
  TruckIcon,
} from "../_components/icons";
import heroImage from "../_assets/hero.jpg";
import manPerfume from "../_assets/products/man-perfume.jpg";
import shalimarPerfume from "../_assets/products/shalimar-guerlain-perfume.jpg";
import tresorPerfume from "../_assets/products/tresor-perfume.jpg";

/* ---------- Les famille olfactives ---------- */
/* elles sont un peu spécial elles n'utilisent pas les couleurs du theme donc autant les mettrent ici */
/* on les déclare pour les lister avec families.map (+ simple si on veut plus tard en rajouter/supprimer/modifier) */

const families = [
  {
    name: "Floral",
    notes: "Rose, jasmin, pivoine",
    gradient: "bg-linear-135 from-[#f5c2d0] to-[#e8a9b8]",
  },
  {
    name: "Boisé",
    notes: "Cèdre, vétiver, santal",
    gradient: "bg-linear-135 from-[#a7b07c] to-[#5f6b3f]",
  },
  {
    name: "Ambré",
    notes: "Vanille, benjoin, ambre",
    gradient: "bg-linear-135 from-[#f0c27b] to-[#b8742e]",
  },
  {
    name: "Hespéridé",
    notes: "Bergamote, citron, néroli",
    gradient: "bg-linear-135 from-[#fbe38c] to-[#f2b84b]",
  },
  {
    name: "Gourmand",
    notes: "Praliné, café, tonka",
    gradient: "bg-linear-135 from-[#d8a98a] to-[#7a4a32]",
  },
];


// liste des produits à afficher dans les nouveautés. A affciher avec un products.map
// \u00A0 = espace insécable pour que ça reste sur une seule et meme ligne car sur téléphone les deux se séparaient
const products: Product[] = [
  {
    id: 1,
    brand: "Maison Orée",
    name: "Ambre Nocturne",
    format: "Eau de parfum · 50\u00A0ml",
    rating: "4,8",
    reviews: 312,
    price: 155.99,
    badge: { label: "Best-seller", variant: "dark" },
    image: shalimarPerfume,
  },
  {
    id: 2,
    brand: "Atelier Lumen",
    name: "Rose Poudrée",
    format: "Eau de parfum · 50\u00A0ml",
    rating: "4,6",
    reviews: 128,
    price: 88,
    badge: { label: "Nouveau", variant: "new" },
    image: tresorPerfume,
  },
  {
    id: 3,
    brand: "Verdane",
    name: "Vétiver Sauvage",
    format: "Eau de toilette · 100\u00A0ml",
    rating: "4,5",
    reviews: 204,
    price: 77,
    badge: { label: "Best-seller", variant: "dark" },
    image: manPerfume,
  },
  {
    id: 4,
    brand: "Ondine & Co",
    name: "Néroli Solaire",
    format: "Eau de toilette · 75\u00A0ml",
    rating: "4,7",
    reviews: 96,
    price: 68.99,
    badge: { label: "Exclusivité", variant: "gold" },
    image: shalimarPerfume,
  },
];

// les filtres de la section "nouveautés", à afficher avec filters.map
const filters = ["Tous", "Femme", "Homme", "Unisexe"];


// les icones de la bannière du bas de la page. A afficher avec perks.map
const perks = [
  {
    title: "Livraison offerte",
    text: "Dès 60 € d’achat, en 48 h",
    icon: <TruckIcon />,
  },
  {
    title: "2 échantillons offerts",
    text: "À choisir à chaque commande",
    icon: <GiftIcon />,
  },
  { title: "Retours gratuits", text: "Sous 30 jours", icon: <ReturnIcon /> },
  {
    title: "Paiement sécurisé",
    text: "Carte, PayPal, Apple Pay",
    icon: <LockIcon />,
  },
];

/* Conteneur commun à plein  d'éléments donc je le définis ici */
const container = "mx-auto max-w-7xl px-4 md:px-6 lg:px-8";

/* ---------- Page ---------- */

export default function Home() {
  return (
    <div className="bg-stone-50 text-stone-900 dark:bg-stone-950 dark:text-stone-100">


      <section aria-label="Mise en avant" className="py-8 md:py-16 lg:py-20">
        <div className={`${container} grid grid-cols-1 items-center gap-8 md:grid-cols-2 lg:gap-16`}>
          <div className="flex max-w-140 flex-col">
            <p className="text-xs font-semibold tracking-widest text-brand-700 uppercase dark:text-brand-300">
              Collection hiver 2026
            </p>
            <h1 className="mt-4 font-display text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
              Trouvez la signature qui vous ressemble.
            </h1>
            <p className="mt-6 text-lg text-stone-700 dark:text-stone-300">
              Des parfums de maisons indépendantes et iconiques, deux
              échantillons offerts à chaque commande et un quiz olfactif pour
              choisir sans se tromper.
            </p>
            <div className="mt-8 flex flex-col gap-3 md:flex-row md:flex-wrap">
              <Button href="#nouveautes" size="lg">
                Découvrir la collection <ArrowRightIcon />
              </Button>
              <Button href="#quiz" variant="secondary" size="lg">
                Faire le quiz olfactif
              </Button>
            </div>
          </div>


          <div className="relative h-85 overflow-hidden rounded-3xl md:h-110 lg:h-130">
            <img
              src={heroImage}
              alt="Sillage - Page d'Accueil"
              className="h-full w-full object-cover"
            />

            {/* Petite carte en position absolute par rapport à l'image */}
            <a
              href="#"
              className="absolute bottom-4 left-4 flex md:bottom-6 md:left-6 items-center gap-3 rounded-2xl border border-stone-200 bg-white py-3 pr-4 pl-3 text-stone-900 shadow-lg transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100 dark:focus-visible:outline-brand-300">
              <span className="size-12 shrink-0 overflow-hidden rounded-full bg-brand-100 dark:bg-brand-900">
                <img
                  src={shalimarPerfume}
                  alt=""
                  className="size-full object-cover"
                />
              </span>
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold tracking-widest text-brand-700 uppercase dark:text-brand-300">
                  Best-seller
                </span>
                <span className="font-medium">Ambre Nocturne</span>
                <Rating value="4,8" reviews={312} />
              </div>
            </a>
          </div>

        </div>
      </section>



      {/* Familles olfactives */}
      <section className="pt-6 pb-12 md:pt-8 md:pb-16 lg:pt-10 lg:pb-20">
        <div className={container}>
          <div className="mb-6 flex items-end justify-between gap-4 md:mb-10">
            <SectionTitle
              eyebrow="Familles olfactives"
              title="Explorer par envie"
            />
            <a href="#" className="text-sm text-brand-700 underline decoration-1 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-500 active:text-brand-900 dark:text-brand-300 dark:hover:text-brand-200 dark:focus-visible:outline-brand-300 dark:active:text-brand-400">
              Tout voir
            </a>
          </div>

          {/* Mobile : liste qui défile horizontalement. Tablette et desktop : grille */}
          <div className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible lg:grid-cols-5 lg:gap-6">
            {families.map((family) => (
              <FamilyCard key={family.name} name={family.name} notes={family.notes} gradient={family.gradient} />
            ))}
          </div>
          
        </div>
      </section>

      {/* Nouveautés & best-sellers */}
      <section className="border-y border-stone-200 bg-white py-12 dark:border-stone-700 dark:bg-stone-900 md:py-16 lg:py-20">
        <div className={container}>
          <div className="mb-8 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
            <SectionTitle
              eyebrow="La sélection du moment"
              title="Nouveautés & best-sellers"
            />

            <div role="group" className="flex flex-wrap gap-2">
              {filters.map((label) => (
                <Button key={label} href="#" variant="secondary" size="sm">
                  {label}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="mt-10 flex justify-center">
            <Button href="#" variant="secondary">
              Voir toutes les nouveautés
            </Button>
          </div>
        </div>
      </section>

      {/* Bannièrre quiz olfactif */}
      <section id="quiz" className="py-12 md:py-16 lg:py-20">
        <div className={container}>
          <div className="grid grid-cols-1 items-center gap-8 rounded-3xl bg-brand-700 p-8 md:grid-cols-[1.2fr_0.8fr] dark:bg-brand-300 md:p-12 lg:p-16">
            <div className="flex flex-col gap-4 text-white dark:text-brand-950">
              <p className="text-sm font-bold tracking-widest uppercase">
                Quiz olfactif · 2 minutes
              </p>
              <h2 className="font-display text-3xl font-medium md:text-4xl lg:text-5xl">
                Votre parfum idéal en 5 questions.
              </h2>
              <p className="max-w-120 text-lg">
                Ambiances préférées, moments de la journée, intensité : on vous
                propose trois parfums et leurs échantillons.
              </p>
              <div className="mt-2">
                <Button href="#" variant="inverse" size="lg">
                  Commencer le quiz <ArrowRightIcon />
                </Button>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="hidden items-end justify-center gap-4 md:flex"
            >
              {[tresorPerfume, shalimarPerfume, manPerfume].map((imageLink, index) => (
                <img
                  key={imageLink}
                  src={imageLink}
                  alt=""
                  className={`w-20 rounded-2xl shadow-lg lg:w-28 ${index === 1 ? "h-40 lg:h-56" : "h-32 lg:h-44" /*pour mettre l'image du milieu plus grande que les autres*/ }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bannière avec 4 icones */}
      <section className="pb-12 md:pb-16 lg:pb-20">
        <div className={container}>
          
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 rounded-2xl border border-stone-200 bg-white p-8 dark:border-stone-700 dark:bg-stone-900">
            {perks.map(({ title, text, icon }) => (
              <li key={title} className="flex items-center gap-4">
                <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand-100 text-brand-800 dark:bg-brand-900 dark:text-brand-100">
                  {icon}
                </span>
                <span className="flex flex-col">
                  <span className="font-medium">{title}</span>
                  <span className="text-sm text-stone-700 dark:text-stone-300">{text}</span>
                </span>
              </li>
            ))}
          </ul>
          
        </div>
      </section>

      {/* Newsletter */}
      <section className="pb-12 md:pb-16 lg:pb-20">
        <div className={container}>
          <div className="grid grid-cols-1 items-center gap-7 rounded-3xl bg-brand-100 p-8 dark:bg-brand-950 md:p-12 lg:grid-cols-2 lg:gap-12 lg:p-16">
            <div className="flex max-w-110 flex-col gap-3">
              <p className="text-xs font-semibold tracking-widest text-brand-700 uppercase dark:text-brand-300">
                La lettre Sillage
              </p>
              <h2 className="font-display text-3xl tracking-tight font-medium lg:text-4xl">
                −10 % sur votre première commande
              </h2>
              <p className="text-stone-700 dark:text-stone-300">
                Nouveautés en avant-première, conseils de nos experts et ventes
                privées.
              </p>
            </div>
            
            <form className="flex w-full max-w-130 flex-col gap-4">
              <label className="text-md font-medium">
                Adresse e-mail
              </label>
              <div className="flex flex-col gap-3 md:flex-row">
                <input
                  type="email"
                  placeholder="nom@exemple.fr"
                  className="min-h-12 flex-1 rounded-lg border border-stone-500 bg-white px-4 placeholder:text-stone-600 hover:border-stone-700 focus:border-brand-700 focus:outline-2 focus:outline-offset-2 focus:outline-brand-500 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-400 dark:hover:border-stone-300 dark:focus:border-brand-300 dark:focus:outline-brand-300"
                />
                <Button href="#" className="min-h-12">
                  S’inscrire
                </Button>
              </div>
              <label className="flex cursor-pointer items-start gap-2.5 text-sm text-stone-700 dark:text-stone-300">
                <input
                  type="checkbox"
                  defaultChecked
                  className="size-4.5 accent-brand-700 dark:accent-brand-300"
                />
                J’accepte de recevoir la lettre Sillage (2 envois par mois,
                désinscription en un clic).
              </label>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
