import type { BestSellerRing } from "@/types/home";

export function filterRingsByQuery(
  rings: BestSellerRing[],
  query: string,
): BestSellerRing[] {
  const tokens = query
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length === 0) return rings;

  return rings.filter((ring) => {
    const words = ring.name.toLowerCase().split(/\s+/);
    return tokens.every((token) =>
      words.some((word) => word.startsWith(token)),
    );
  });
}
