import manPerfume from "../_assets/products/man-perfume.jpg";
import shalimarPerfume from "../_assets/products/shalimar-guerlain-perfume.jpg";
import tresorPerfume from "../_assets/products/tresor-perfume.jpg";
import floraBloom from "../_assets/products/florabloom.png";
import oudEssentiel from "../_assets/products/oud-essentiel.png";
import patchouliArdent from "../_assets/products/patchouli-ardent.png";
import type { BadgeVariant } from "../_components/badge";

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

  description: string;
  family: string;
  topNotes: string[];
  heartNotes: string[];
  baseNotes: string[];
  galery: string[];
  bottleSizes: { size: string; price: number }[];
  feedback: {
    user: string;
    rating: number;
    commentTitle: string;
    comment: string;
  }[];
};

// les .png sont des flacons détourés (fond transparent) : on les affiche en entier
// les .jpg sont des photos : elles remplissent leur cadre
export const isCutout = (src: string) => src.endsWith(".png");

// liste de tous les produits du site. A afficher avec un products.map
// \u00A0 = espace insécable pour que ça reste sur une seule et meme ligne car sur téléphone les deux se séparaient
export const products: Product[] = [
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

    description:
      "Un sillage chaud et lumineux, entre résines dorées et vanille fumée. Une signature pour celles et ceux qui aiment qu’on se retourne sur leur passage.",
    family: "Ambrée",
    topNotes: ["Bergamote", "Poivre rose", "Cardamome"],
    heartNotes: ["Ambre", "Labdanum", "Rose de Damas"],
    baseNotes: ["Vanille de Madagascar", "Benjoin", "Santal"],
    galery: [shalimarPerfume, oudEssentiel, tresorPerfume, patchouliArdent],
    bottleSizes: [
      { size: "30\u00A0ml", price: 72 },
      { size: "50\u00A0ml", price: 98 },
      { size: "100\u00A0ml", price: 138 },
    ],
    feedback: [
      {
        user: "Camille L.",
        rating: 5,
        commentTitle: "Mon parfum de l’hiver",
        comment:
          "Tenue impressionnante, on me le complimente à chaque soirée. Le fond vanillé est sublime sans être sucré.",
      },
      {
        user: "Thomas R.",
        rating: 4,
        commentTitle: "Chaud et élégant",
        comment:
          "Très beau sillage, un peu discret les premières minutes puis il s’installe. Je l’aurais aimé un poil plus boisé.",
      },
    ],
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

    description:
      "Une rose tendre posée sur un voile d’iris et de musc blanc. Douce, poudrée, elle se porte comme un pull en cachemire.",
    family: "Florale",
    topNotes: ["Litchi", "Poire", "Bergamote"],
    heartNotes: ["Rose centifolia", "Iris", "Pivoine"],
    baseNotes: ["Musc blanc", "Vanille", "Ambrette"],
    galery: [tresorPerfume, floraBloom, shalimarPerfume, manPerfume],
    bottleSizes: [
      { size: "50\u00A0ml", price: 88 },
      { size: "100\u00A0ml", price: 124 },
    ],
    feedback: [
      {
        user: "Inès M.",
        rating: 5,
        commentTitle: "Délicat et addictif",
        comment:
          "Exactement la rose que je cherchais : pas vieillotte du tout, très douce sur la peau.",
      },
      {
        user: "Léa D.",
        rating: 4,
        commentTitle: "Joli mais discret",
        comment: "Très agréable, mais il faut en remettre en fin de journée.",
      },
    ],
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

    description:
      "Un vétiver vert et fumé, réveillé par le pamplemousse. Frais le matin, plus boisé au fil des heures.",
    family: "Boisée",
    topNotes: ["Pamplemousse", "Citron", "Poivre noir"],
    heartNotes: ["Vétiver d’Haïti", "Géranium", "Sauge sclarée"],
    baseNotes: ["Cèdre", "Mousse de chêne", "Encens"],
    galery: [manPerfume, patchouliArdent, oudEssentiel, shalimarPerfume],
    bottleSizes: [
      { size: "50\u00A0ml", price: 54 },
      { size: "100\u00A0ml", price: 77 },
      { size: "150\u00A0ml", price: 98 },
    ],
    feedback: [
      {
        user: "Hugo B.",
        rating: 5,
        commentTitle: "Mon classique du bureau",
        comment: "Frais sans être banal, et il tient toute la journée.",
      },
      {
        user: "Nadia K.",
        rating: 4,
        commentTitle: "Très nature",
        comment:
          "On sent vraiment la terre et les herbes. Un peu fort au départ, parfait ensuite.",
      },
    ],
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

    description:
      "Une brassée de fleurs d’oranger sous le soleil de midi, adoucie par un fond de musc et de monoï.",
    family: "Hespéridée",
    topNotes: ["Néroli", "Mandarine", "Petit grain"],
    heartNotes: ["Fleur d’oranger", "Jasmin", "Ylang-ylang"],
    baseNotes: ["Monoï", "Musc", "Bois blond"],
    galery: [shalimarPerfume, floraBloom, tresorPerfume, oudEssentiel],
    bottleSizes: [
      { size: "30\u00A0ml", price: 39 },
      { size: "75\u00A0ml", price: 68.99 },
      { size: "125\u00A0ml", price: 92 },
    ],
    feedback: [
      {
        user: "Sarah P.",
        rating: 5,
        commentTitle: "Les vacances en flacon",
        comment: "Lumineux et joyeux, parfait pour l’été.",
      },
      {
        user: "Julien T.",
        rating: 4,
        commentTitle: "Frais et léger",
        comment: "Très agréable, idéal après la douche. Tenue moyenne.",
      },
    ],
  },
  {
    id: 5,
    brand: "Guerlain",
    name: "Oud Essentiel",
    format: "Eau de parfum · 125\u00A0ml",
    rating: "4,9",
    reviews: 58,
    price: 175,
    badge: { label: "Nouveau", variant: "new" },
    image: oudEssentiel,

    description:
      "Un oud profond et velouté, éclairé par le safran et adouci par le cuir. Intense, il se porte par petites touches.",
    family: "Boisée orientale",
    topNotes: ["Safran", "Cardamome", "Bergamote"],
    heartNotes: ["Oud", "Rose turque", "Cuir"],
    baseNotes: ["Patchouli", "Ambre gris", "Bois de santal"],
    galery: [oudEssentiel, patchouliArdent, floraBloom, manPerfume],
    bottleSizes: [
      { size: "75\u00A0ml", price: 135 },
      { size: "125\u00A0ml", price: 175 },
      { size: "200\u00A0ml", price: 245 },
    ],
    feedback: [
      {
        user: "Karim A.",
        rating: 5,
        commentTitle: "Puissant et raffiné",
        comment:
          "Deux pulvérisations suffisent pour toute la soirée. Superbe flacon.",
      },
      {
        user: "Élodie V.",
        rating: 5,
        commentTitle: "Coup de cœur",
        comment:
          "Je pensais que l’oud n’était pas pour moi, celui-ci m’a fait changer d’avis.",
      },
    ],
  },
  {
    id: 6,
    brand: "Guerlain",
    name: "Flora Bloom",
    format: "Eau de toilette · 125\u00A0ml",
    rating: "4,6",
    reviews: 141,
    price: 119,
    badge: { label: "Best-seller", variant: "dark" },
    image: floraBloom,

    description:
      "Un bouquet de pivoine et de fleurs blanches, pétillant et frais, comme un jardin juste après la pluie.",
    family: "Florale fruitée",
    topNotes: ["Poire", "Bergamote", "Feuilles vertes"],
    heartNotes: ["Pivoine", "Jasmin", "Muguet"],
    baseNotes: ["Musc blanc", "Cèdre", "Vétiver"],
    galery: [floraBloom, tresorPerfume, oudEssentiel, shalimarPerfume],
    bottleSizes: [
      { size: "75\u00A0ml", price: 89 },
      { size: "125\u00A0ml", price: 119 },
      { size: "200\u00A0ml", price: 165 },
    ],
    feedback: [
      {
        user: "Manon G.",
        rating: 5,
        commentTitle: "Frais et printanier",
        comment: "Idéal pour la journée, il sent vraiment le jardin.",
      },
      {
        user: "Chloé F.",
        rating: 4,
        commentTitle: "Très joli",
        comment: "Léger et agréable, je le remets à midi.",
      },
    ],
  },
  {
    id: 7,
    brand: "Guerlain",
    name: "Patchouli Ardent",
    format: "Eau de parfum · 125\u00A0ml",
    rating: "4,7",
    reviews: 77,
    price: 165,
    badge: { label: "Exclusivité", variant: "gold" },
    image: patchouliArdent,

    description:
      "Un patchouli chaleureux et épicé, enveloppé de cacao et de vanille. Une signature magnétique pour les soirées.",
    family: "Chyprée gourmande",
    topNotes: ["Gingembre", "Poivre rose", "Bergamote"],
    heartNotes: ["Patchouli", "Cacao", "Iris"],
    baseNotes: ["Vanille", "Fève tonka", "Ambre"],
    galery: [patchouliArdent, oudEssentiel, manPerfume, floraBloom],
    bottleSizes: [
      { size: "75\u00A0ml", price: 125 },
      { size: "125\u00A0ml", price: 165 },
      { size: "200\u00A0ml", price: 230 },
    ],
    feedback: [
      {
        user: "Antoine S.",
        rating: 5,
        commentTitle: "Magnétique",
        comment:
          "Chaud, épicé, gourmand sans excès. On me demande toujours ce que je porte.",
      },
      {
        user: "Lucie R.",
        rating: 4,
        commentTitle: "Pour l’hiver",
        comment: "Très beau, mais un peu trop intense pour l’été à mon goût.",
      },
    ],
  },
];
