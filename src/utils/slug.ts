export function toCollectionSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export function encodeCollectionSlug(name: string): string {
  return encodeURIComponent(toCollectionSlug(name));
}
