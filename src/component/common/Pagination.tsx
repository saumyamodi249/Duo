import { LuArrowLeft, LuArrowRight } from "react-icons/lu";
import { pagination4 } from "@/services/pagination";
import type { PaginationProps } from "@/types/common";

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  onPrevPage,
  onNextPage,
  className = "mt-20 px-2.5 md:px-8 lg:hidden",
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const paginationItems = pagination4(currentPage, totalPages);

  return (
    <div className={className}>
      <div className="border-t border-divider-faq pt-10">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            aria-label="Previous page"
            disabled={currentPage === 1}
            onClick={onPrevPage}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border transition-colors ${
              currentPage === 1
                ? "border-track-bg text-muted-text"
                : "cursor-pointer border-burgundy-dark text-burgundy-dark"
            }`}
          >
            <LuArrowLeft size={14} />
          </button>

          <div className="flex items-center gap-3 text-[15px] font-medium text-burgundy-dark">
            {paginationItems.map((item, idx) => {
              if (item === "...") {
                return (
                  <div key={`ellipsis-${idx}`} className="px-1">
                    ...
                  </div>
                );
              }
              const isActive = item === currentPage;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onPageChange(item)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-[6px] transition-colors ${
                    isActive
                      ? "bg-burgundy text-hero-text"
                      : "text-burgundy-dark hover:bg-card-bg"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next page"
            disabled={currentPage === totalPages}
            onClick={onNextPage}
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[6px] border transition-colors ${
              currentPage === totalPages
                ? "border-track-bg text-muted-text"
                : "cursor-pointer border-burgundy-dark text-burgundy-dark"
            }`}
          >
            <LuArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
