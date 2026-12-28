import type { ViewCollectionTitleProps } from "@/types/common";

export function Title({ titleName, isAllSelected }: ViewCollectionTitleProps) {
  return (
    <div className="w-full text-center text-[36px] font-medium leading-none tracking-[-0.01em] text-burgundy-dark md:text-[52px] lg:text-[74px]">
      {isAllSelected ? "All Ring" : `The ${titleName}`}
      <br />
      Collection
    </div>
  );
}
