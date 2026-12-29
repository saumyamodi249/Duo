import type { ViewCollectionTitleProps } from "@/types/common";

export function Title({ titleName, isAllSelected }: ViewCollectionTitleProps) {
  return (
    <div className="w-full text-center text-4xl font-medium text-hero-title text-burgundy-dark md:text-[3.25rem] lg:text-[4.625rem]">
      {isAllSelected ? "All Ring" : `The ${titleName}`}
      <br />
      Collection
    </div>
  );
}
