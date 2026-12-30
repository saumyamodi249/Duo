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
  "Silver heart": ["/rings/ring-1.webp", "/rings/ring-5.webp", "/rings/ring-9.webp"],
  Perlé: ["/rings/ring-2.webp", "/rings/ring-6.webp", "/rings/ring-10.webp"],
  Romance: ["/rings/ring-3.webp", "/rings/ring-7.webp", "/rings/ring-11.webp"],
  Vintage: ["/rings/ring-4.webp", "/rings/ring-8.webp", "/rings/ring-12.webp"],
  Classic: ["/rings/ring-2.webp", "/rings/ring-5.webp", "/rings/ring-8.webp"],
  Contemporain: ["/rings/ring-6.webp", "/rings/ring-9.webp", "/rings/ring-12.webp"],
  Artisanal: ["/rings/ring-1.webp", "/rings/ring-7.webp", "/rings/ring-10.webp"],
  Brillant: ["/rings/ring-4.webp", "/rings/ring-11.webp", "/rings/ring-3.webp"],
  Bicolore: ["/rings/ring-3.webp", "/rings/ring-8.webp", "/rings/ring-11.webp"],
  "Marked by love": ["/rings/ring-1.webp", "/rings/ring-4.webp", "/rings/ring-10.webp"],
  "Steals your heart": ["/rings/ring-5.webp", "/rings/ring-7.webp", "/rings/ring-12.webp"],
  Multicolor: ["/rings/ring-12.webp", "/rings/ring-3.webp", "/rings/ring-8.webp"],
};

export const DEFAULT_COLLECTION_FILTER = OUR_COLLECTION_FILTERS[0];
export const DEFAULT_COLLECTION_IMAGE =
  OUR_COLLECTION_RING_POOLS[DEFAULT_COLLECTION_FILTER][0];
export const FALLBACK_COLLECTION_IMAGES = BEST_SELLING_RINGS.map(
  (ring) => ring.image
);
