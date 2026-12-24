import type { CollectionItem } from "@/types/common";

export const COLLECTION_ITEMS: CollectionItem[] = [
  { id: "col-1", name: "Silver Heart 658", image: "/rings/ring-1.svg" },
  { id: "col-2", name: "Classique 276", image: "/rings/ring-2.svg" },
  { id: "col-3", name: "Bicolor 011", image: "/rings/ring-3.svg" },
  { id: "col-4", name: "Silver Heart 658", image: "/rings/ring-1.svg" },
  { id: "col-5", name: "Classique 276", image: "/rings/ring-2.svg" },
  { id: "col-6", name: "Bicolor 011", image: "/rings/ring-3.svg" },
  { id: "col-7", name: "Silver Heart 658", image: "/rings/ring-1.svg" },
  { id: "col-8", name: "Classique 276", image: "/rings/ring-2.svg" },
  { id: "col-9", name: "Bicolor 011", image: "/rings/ring-3.svg" },
  { id: "col-10", name: "Silver Heart 658", image: "/rings/ring-1.svg" },
  { id: "col-11", name: "Classique 276", image: "/rings/ring-2.svg" },
  { id: "col-12", name: "Bicolor 011", image: "/rings/ring-3.svg" },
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
