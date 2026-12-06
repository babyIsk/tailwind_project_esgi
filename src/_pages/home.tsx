import Button from "../_components/button";
import FamilyCard from "../_components/familyCard";
import NewsletterForm from "../_components/newsletterForm";
import ProductCard, { type Product } from "../_components/productCard";
import Rating from "../_components/rating";
import SectionHeading from "../_components/sectionHeading";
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

const products: Product[] = [
  {
    id: 1,
    brand: "Maison Orée",
    name: "Ambre Nocturne",
    format: "Eau de parfum · 50 ml",
    rating: "4,8",
    reviews: 312,
    price: 98,
    badge: { label: "Best-seller", variant: "dark" },
    image: shalimarPerfume,
  },
  {
    id: 2,
    brand: "Atelier Lumen",
    name: "Rose Poudrée",
    format: "Eau de parfum · 50 ml",
    rating: "4,6",
    reviews: 128,
    price: 86,
    badge: { label: "Nouveau", variant: "new" },
    image: tresorPerfume,
  },
  {
    id: 3,
    brand: "Verdane",
    name: "Vétiver Sauvage",
    format: "Eau de toilette · 100 ml",
    rating: "4,5",
    reviews: 204,
    price: 59,
    oldPrice: 74,
    badge: { label: "−20 %", variant: "sale" },
    image: manPerfume,
  },
  {
    id: 4,
    brand: "Ondine & Co",
    name: "Néroli Solaire",
    format: "Eau de toilette · 75 ml",
    rating: "4,7",
    reviews: 96,
    price: 68,
    badge: { label: "Exclusivité", variant: "gold" },
    image: shalimarPerfume,
  },
];

const filters = ["Tous", "Femme", "Homme", "Unisexe"];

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
const container = "mx-auto max-w-7xl px-8";

/* ---------- Page ---------- */

export default function Home() {
  return (
    <div className="bg-stone-50 text-stone-900">
      {/* Hero */}
      <section aria-label="Mise en avant" className="py-20">
        <div className={`${container} grid grid-cols-2 items-center gap-16`}>
          <div className="flex max-w-140 flex-col">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand-700 uppercase">
              Collection hiver 2026
            </p>
            <h1 className="mt-4 font-display text-6xl font-medium tracking-tight">
              Trouvez la signature qui vous ressemble.
            </h1>
            <p className="mt-6 text-lg text-stone-700">
              Des parfums de maisons indépendantes et iconiques, deux
              échantillons offerts à chaque commande et un quiz olfactif pour
              choisir sans se tromper.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#nouveautes" size="lg">
                Découvrir la collection <ArrowRightIcon />
              </Button>
              <Button href="#quiz" variant="secondary" size="lg">
                Faire le quiz olfactif
              </Button>
            </div>
          </div>


          <div className="relative h-130 overflow-hidden rounded-3xl">
            <img
              src={heroImage}
              alt="Sillage - Page d'Accueil"
              className="h-full w-full object-cover"
            />

            {/* Petite carte en position absolute par rapport à l'image */}
            <a
              href="#"
              className="absolute bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-stone-200 bg-white py-3 pr-4 pl-3 text-stone-900 shadow-lg transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-500">
              <span className="size-12 shrink-0 overflow-hidden rounded-full bg-brand-100">
                <img
                  src={shalimarPerfume}
                  alt=""
                  className="size-full object-cover"
                />
              </span>
              <div className="flex flex-col">
                <span className="text-[11px] font-semibold tracking-[0.2em] text-brand-700 uppercase">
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
      <section aria-labelledby="familles" className="pt-10 pb-20">
        <div className={container}>
          <div className="mb-10 flex items-end justify-between gap-4">
            <SectionHeading
              id="familles"
              eyebrow="Familles olfactives"
              title="Explorer par envie"
            />
            <a
              href="#"
              className="text-sm whitespace-nowrap text-brand-700 underline decoration-1 underline-offset-4 transition-colors hover:text-brand-800 hover:decoration-2 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-500 active:text-brand-900"
            >
              Tout voir
            </a>
          </div>
          <div className="grid grid-cols-5 gap-6">
            {families.map((family) => (
              <FamilyCard key={family.name} {...family} />
            ))}
          </div>
        </div>
      </section>

      {/* Nouveautés & best-sellers */}
      <section
        aria-labelledby="nouveautes"
        className="border-y border-stone-200 bg-white py-20"
      >
        <div className={container}>
          <div className="mb-8 flex items-end justify-between gap-5">
            <SectionHeading
              id="nouveautes"
              eyebrow="La sélection du moment"
              title="Nouveautés & best-sellers"
            />
            <div
              role="group"
              aria-label="Filtrer par genre"
              className="flex flex-wrap gap-2"
            >
              {filters.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={index === 0}
                  className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-stone-500 bg-white px-4.5 py-2 text-sm font-medium text-stone-700 transition hover:border-stone-900 hover:text-stone-900 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-500 active:scale-97 aria-pressed:border-brand-700 aria-pressed:bg-brand-100 aria-pressed:text-brand-800"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-4 gap-6">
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

      {/* Quiz olfactif */}
      <section aria-labelledby="quiz" className="py-20">
        <div className={container}>
          <div className="grid grid-cols-[1.2fr_0.8fr] items-center gap-8 rounded-3xl bg-brand-700 p-16">
            <div className="flex flex-col gap-4 text-white">
              <p className="text-xs font-semibold tracking-[0.2em] uppercase">
                Quiz olfactif · 2 minutes
              </p>
              <h2 id="quiz" className="font-display text-5xl font-medium">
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
              className="flex items-end justify-center gap-4"
            >
              {[tresorPerfume, shalimarPerfume, manPerfume].map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt=""
                  className={`w-28 rounded-2xl object-cover shadow-lg ${i === 1 ? "h-56" : "h-44"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Engagements */}
      <section aria-label="Nos engagements" className="pb-20">
        <div className={container}>
          <ul className="grid grid-cols-4 gap-6 rounded-2xl border border-stone-200 bg-white p-8">
            {perks.map(({ title, text, icon }) => (
              <li key={title} className="flex items-center gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-800">
                  {icon}
                </span>
                <span className="flex flex-col">
                  <span className="font-medium">{title}</span>
                  <span className="text-sm text-stone-700">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Newsletter */}
      <section aria-labelledby="newsletter" className="pb-20">
        <div className={container}>
          <div className="grid grid-cols-2 items-center gap-12 rounded-3xl bg-brand-100 p-16">
            <div className="flex max-w-110 flex-col gap-3">
              <p className="text-xs font-semibold tracking-[0.2em] text-brand-700 uppercase">
                La lettre Sillage
              </p>
              <h2
                id="newsletter"
                className="font-display text-4xl font-medium tracking-[-0.01em]"
              >
                −10 % sur votre première commande
              </h2>
              <p className="text-stone-700">
                Nouveautés en avant-première, conseils de nos experts et ventes
                privées.
              </p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </section>
    </div>
  );
}
