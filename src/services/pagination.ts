export function pagination4(
  currentPage: number,
  totalPages: number
): (number | "...")[] {
  if (totalPages <= 3) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  if (currentPage <= totalPages - 2) {
    return [currentPage, currentPage + 1, "...", totalPages];
  }
  if (currentPage === totalPages - 1) {
    return [1, "...", totalPages - 1, totalPages];
  }
  return [1, 2, "...", totalPages];
}
