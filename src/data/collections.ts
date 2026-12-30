import type {
  ClientTestimonial,
  CollectionItem,
  SalesShopItem,
} from "@/types/common";

export const COLLECTION_EXPLORE_CONTENT = {
  titleLine1: "Explore our",
  titleLine2: "collections",
};

export const COLLECTION_LIST_CONTENT = {
  label: "Collection",
  cta: "View collection",
  prevAriaLabel: "Previous collection",
  nextAriaLabel: "Next collection",
};

export const VIEW_COLLECTION_CONTENT = {
  allTitle: "All Ring",
  collectionLabel: "Collection",
  filterHeading: "Choose a collections",
  productsPrefix: "Products:",
  addToBasket: "Add to basket",
};

export const CLIENTS_SAY_CONTENT = {
  title: "What clients say",
};

export const SALES_SHOP_CONTENT = {
  title: "Sales shope",
  cta: "Find a store",
};

export const COLLECTION_ITEMS: CollectionItem[] = [
  { id: "col-1", name: "Silver heart", image: "/rings/ring-1.webp" },
  { id: "col-2", name: "Perlé", image: "/rings/ring-2.webp" },
  { id: "col-3", name: "Romance", image: "/rings/ring-3.webp" },
  { id: "col-4", name: "Vintage", image: "/rings/ring-4.webp" },
  { id: "col-5", name: "Classic", image: "/rings/ring-5.webp" },
  { id: "col-6", name: "Contemporain", image: "/rings/ring-6.webp" },
  { id: "col-7", name: "Artisanal", image: "/rings/ring-7.webp" },
  { id: "col-8", name: "Brillant", image: "/rings/ring-8.webp" },
  { id: "col-9", name: "Bicolore", image: "/rings/ring-9.webp" },
  { id: "col-10", name: "Marked by love", image: "/rings/ring-10.webp" },
  { id: "col-11", name: "Steals your heart", image: "/rings/ring-11.webp" },
  { id: "col-12", name: "Multicolor", image: "/rings/ring-12.webp" },
];

export const DOT_ROTATIONS = [
  "rotate-0",
  "rotate-[30deg]",
  "rotate-[60deg]",
  "rotate-[90deg]",
  "rotate-[120deg]",
  "rotate-[150deg]",
  "rotate-[180deg]",
  "rotate-[210deg]",
  "rotate-[240deg]",
  "rotate-[270deg]",
  "rotate-[300deg]",
  "rotate-[330deg]",
] as const;

export const COUNTER_ROTATIONS = [
  "rotate-0",
  "-rotate-[30deg]",
  "-rotate-[60deg]",
  "-rotate-[90deg]",
  "-rotate-[120deg]",
  "-rotate-[150deg]",
  "-rotate-[180deg]",
  "-rotate-[210deg]",
  "-rotate-[240deg]",
  "-rotate-[270deg]",
  "-rotate-[300deg]",
  "-rotate-[330deg]",
] as const;

export const LABEL_OFFSETS = [
  "bottom-5 left-1/2 -translate-x-1/2",
  "bottom-4 left-4",
  "bottom-2 left-5",
  "top-1/2 left-6 -translate-y-1/2",
  "top-2 left-5",
  "top-4 left-4",
  "top-5 left-1/2 -translate-x-1/2",
  "top-4 right-4",
  "top-2 right-5",
  "top-1/2 right-6 -translate-y-1/2",
  "bottom-2 right-5",
  "bottom-4 right-4",
] as const;

export const COLLECTION_FILTERS = [
  "All",
  "Silver heart",
  "Perlé",
  "Romance",
  "Vintage",
  "Classic",
  "Contemporain",
  "Artisanal",
  "Brillant",
  "Bicolore",
  "Marked by love",
  "Steals your heart",
  "Multicolor",
] as const;

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    id: "client-1",
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam placerat neque magna. Donec cursus luctus diam tincidunt congue. Fusce in nulla ut quam egestas viverra non varius ante. Aenean porta scelerisque porta. Cras vel neque ante.",
    name: "Pierre-Germain Marlier",
    city: "Bruxelles",
    initials: "PG",
    avatar: "/collection/client-pierre.webp",
  },
  {
    id: "client-2",
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam placerat neque magna. Donec cursus luctus diam tincidunt congue. Fusce in nulla ut quam egestas viverra non varius ante. Aenean porta scelerisque porta. Cras vel neque ante.",
    name: "Lucie Tel",
    city: "Namur",
    initials: "LT",
  },
  {
    id: "client-3",
    quote: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam placerat neque magna. Donec cursus luctus diam tincidunt congue. Fusce in nulla ut quam egestas viverra non varius ante. Aenean porta scelerisque porta. Cras vel neque ante.",
    name: "Antoine Jude",
    city: "Tournai",
    initials: "AJ",
    avatar: "/collection/client-antoine.webp",
  },
];

export const SALES_SHOPS: SalesShopItem[] = [
  {
    id: "shop-1",
    name: "Aurélia jewellery",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    image: "/home/FindStoreSection/find-store-bg.webp",
  },
  {
    id: "shop-2",
    name: "Aura jewellery",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    image: "/contact/hero-bg.webp",
  },
  {
    id: "shop-3",
    name: "Atelier des gemmes",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    image: "/home/FindStoreSection/find-store-bg.webp",
  },
];
