import { BEST_SELLING_RINGS } from "@/utils/rings";

export const OUR_COLLECTION_FILTERS = [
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

export const OUR_COLLECTION_RING_POOLS: Record<string, string[]> = {
  "Silver heart": ["/rings/ring-1.svg", "/rings/ring-5.svg", "/rings/ring-9.svg"],
  Perlé: ["/rings/ring-2.svg", "/rings/ring-6.svg", "/rings/ring-10.svg"],
  Romance: ["/rings/ring-3.svg", "/rings/ring-7.svg", "/rings/ring-11.svg"],
  Vintage: ["/rings/ring-4.svg", "/rings/ring-8.svg", "/rings/ring-12.svg"],
  Classic: ["/rings/ring-2.svg", "/rings/ring-5.svg", "/rings/ring-8.svg"],
  Contemporain: ["/rings/ring-6.svg", "/rings/ring-9.svg", "/rings/ring-12.svg"],
  Artisanal: ["/rings/ring-1.svg", "/rings/ring-7.svg", "/rings/ring-10.svg"],
  Brillant: ["/rings/ring-4.svg", "/rings/ring-11.svg", "/rings/ring-3.svg"],
  Bicolore: ["/rings/ring-3.svg", "/rings/ring-8.svg", "/rings/ring-11.svg"],
  "Marked by love": ["/rings/ring-1.svg", "/rings/ring-4.svg", "/rings/ring-10.svg"],
  "Steals your heart": ["/rings/ring-5.svg", "/rings/ring-7.svg", "/rings/ring-12.svg"],
  Multicolor: ["/rings/ring-12.svg", "/rings/ring-3.svg", "/rings/ring-8.svg"],
};

export const DEFAULT_COLLECTION_FILTER = OUR_COLLECTION_FILTERS[0];
export const DEFAULT_COLLECTION_IMAGE =
  OUR_COLLECTION_RING_POOLS[DEFAULT_COLLECTION_FILTER][0];
export const FALLBACK_COLLECTION_IMAGES = BEST_SELLING_RINGS.map(
  (ring) => ring.image
);
