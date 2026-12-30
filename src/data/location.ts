import type { PartnerLogo, StoreLocation } from "@/types/location";

export const LOCATION_HERO_CONTENT = {
  titleLine1: "Find a",
  titleLine2: "distributor",
  titleLine3: "near you",
  descriptionLine1: "Discover your nearest DUO distributor and explore our",
  descriptionLine2: "collections with expert guidance and personalised advice.",
};

export const LOCATION_SEARCH_CONTENT = {
  heading: "Find a store",
  placeholder: "Street, ZIP code, City",
  submitAriaLabel: "Search stores",
};

export const LOCATION_RESULTS_CONTENT = {
  heading: "Results",
  countPrefix: "Résultat",
};

const BASE_STORES: StoreLocation[] = [
  {
    id: "store-1",
    name: "Aurélia jewellery",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.8225,
    lng: 4.382,
  },
  {
    id: "store-2",
    name: "Aura jewellery",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.838,
    lng: 4.215,
  },
  {
    id: "store-3",
    name: "Atelier des gemmes",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.801,
    lng: 4.028,
  },
  {
    id: "store-4",
    name: "Atelier des gemmes",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.889,
    lng: 4.541,
  },
  {
    id: "store-5",
    name: "Aurélia jewellery",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.922,
    lng: 4.702,
  },
  {
    id: "store-6",
    name: "Aura jewellery",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.855,
    lng: 4.355,
  },
  {
    id: "store-7",
    name: "Atelier des gemmes",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.842,
    lng: 4.445,
  },
  {
    id: "store-8",
    name: "Atelier des gemmes",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.812,
    lng: 4.315,
  },
  {
    id: "store-9",
    name: "Aurélia jewellery",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.871,
    lng: 4.405,
  },
  {
    id: "store-10",
    name: "Aura jewellery",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.798,
    lng: 4.358,
  },
  {
    id: "store-11",
    name: "Atelier des gemmes",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.865,
    lng: 4.265,
  },
  {
    id: "store-12",
    name: "Atelier des gemmes",
    address: "Avenue des cerf 132 - 1050 Ixelles",
    city: "Ixelles",
    zip: "1050",
    phone: "02.653.49.87.31",
    email: "info@aurelia.com",
    lat: 50.835,
    lng: 4.585,
  },
];

const BOUTIQUE_NAMES = [
  "Orne Bijouterie",
  "Maison Lune",
  "Velin Joaillier",
  "Seve Fine Jewelry",
  "Nacre Atelier",
  "Marele Joaillerie",
  "Ormea Diamonds",
  "Maison Solis",
  "Céleste Alliances",
  "Éclat d'Or",
  "Perle & Diamant",
  "Galerie Véra",
  "Maison Lumière",
  "Atelier d'Anvers",
  "Brillant Royal",
];

const STREETS = [
  "Rue Neuve",
  "Avenue Louise",
  "Meir",
  "Veldstraat",
  "Bondgenotenlaan",
  "Rue des Tongres",
  "Chaussée de Waterloo",
  "Korenmarkt",
  "Rue Feronstrée",
  "Rue de Fer",
  "Steenstraat",
  "Leuvensesteenweg",
];

const BELGIAN_CITIES = [
  { city: "Brussels", zip: "1000", lat: 50.8503, lng: 4.3517 },
  { city: "Ixelles", zip: "1050", lat: 50.8225, lng: 4.382 },
  { city: "Antwerp", zip: "2000", lat: 51.2194, lng: 4.4025 },
  { city: "Gent", zip: "9000", lat: 51.0543, lng: 3.7174 },
  { city: "Leuven", zip: "3000", lat: 50.8798, lng: 4.7005 },
  { city: "Brugge", zip: "8000", lat: 51.2093, lng: 3.2247 },
  { city: "Liège", zip: "4000", lat: 50.6326, lng: 5.5797 },
  { city: "Namur", zip: "5000", lat: 50.4674, lng: 4.8719 },
  { city: "Mons", zip: "7000", lat: 50.4542, lng: 3.9567 },
  { city: "Mechelen", zip: "2800", lat: 51.0259, lng: 4.4776 },
  { city: "Hasselt", zip: "3500", lat: 50.9307, lng: 5.3325 },
  { city: "Kortrijk", zip: "8500", lat: 50.829, lng: 3.2649 },
  { city: "Waterloo", zip: "1410", lat: 50.7147, lng: 4.3991 },
  { city: "Uccle", zip: "1180", lat: 50.7997, lng: 4.3372 },
];

const GENERATED_STORES: StoreLocation[] = Array.from(
  { length: 146 },
  (_, index) => {
    const idNum = index + 13;
    const baseName = BOUTIQUE_NAMES[index % BOUTIQUE_NAMES.length];
    const street = STREETS[index % STREETS.length];
    const loc = BELGIAN_CITIES[index % BELGIAN_CITIES.length];
    const streetNum = 12 + ((index * 7) % 180);
    const latOffset = ((index % 7) - 3) * 0.008;
    const lngOffset = (((index * 3) % 7) - 3) * 0.01;
    const slug = baseName
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "");

    return {
      id: `store-${idNum}`,
      name: `${baseName} ${loc.city}`,
      address: `${street} ${streetNum} - ${loc.zip} ${loc.city}`,
      city: loc.city,
      zip: loc.zip,
      phone: `02.${String(100 + (index % 899)).padStart(3, "0")}.${String(10 + (index % 89)).padStart(2, "0")}.${String(10 + ((index * 3) % 89)).padStart(2, "0")}`,
      email: `info@${slug}.be`,
      lat: Number((loc.lat + latOffset).toFixed(4)),
      lng: Number((loc.lng + lngOffset).toFixed(4)),
    };
  }
);

export const LOCATION_STORES: StoreLocation[] = [
  ...BASE_STORES,
  ...GENERATED_STORES,
];

export const LOCATION_PARTNER_LOGOS: PartnerLogo[] = [
  { src: "/location/orne.svg", alt: "Orne", width: 104, height: 27 },
  { src: "/location/lune.svg", alt: "Lune", width: 112, height: 28 },
  { src: "/location/velin.svg", alt: "Velin", width: 123, height: 30 },
  { src: "/location/seve.svg", alt: "Seve", width: 96, height: 26 },
  { src: "/location/nacre.svg", alt: "Nacre", width: 102, height: 28 },
  { src: "/location/marele.svg", alt: "Marele", width: 108, height: 26 },
  { src: "/location/ormea.svg", alt: "Ormea", width: 120, height: 28 },
];
