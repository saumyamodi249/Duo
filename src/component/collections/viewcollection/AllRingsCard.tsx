import { LuShoppingBag } from "react-icons/lu";
import { RingCard } from "@/component/common/RingCard";
import { COLLECTION_FILTERS } from "@/data/collections";
import type { AllRingsCardProps } from "@/types/common";

export function AllRingsCard({
  rings,
  selectedIndex,
  onSelectFilter,
}: AllRingsCardProps) {
  return (
    <>
      {/* Filter Bar */}
      <div className="px-5 pt-16 md:px-8 md:pt-20 lg:px-[50px] lg:pt-30">
        <div className="flex items-center justify-between gap-4">
          <div className="text-[24px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark">
            Choose a collections
          </div>
          <div className="text-[12px] font-normal text-muted-text">
            Products: {rings.length}
          </div>
        </div>

        <div className="mt-[30px] flex flex-wrap gap-2.5">
          {COLLECTION_FILTERS.map((filter, idx) => {
            const isActive = selectedIndex === idx;
            return (
              <button
                key={`${filter}-${idx}`}
                type="button"
                onClick={() => onSelectFilter(idx)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-[6px] border-[0.5px] py-[14px] px-[17.5px] text-[12px] font-medium leading-none transition-colors ${
                  isActive
                    ? "border-transparent bg-burgundy text-hero-text"
                    : "border-muted-text bg-transparent text-burgundy-dark hover:border-burgundy"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-column Ring Grid using common RingCard */}
      <div className="mt-[30px] grid grid-cols-1 gap-x-5 gap-y-10 px-5 sm:grid-cols-2 md:px-8 lg:grid-cols-4 lg:px-[50px]">
        {rings.map((ring) => (
          <RingCard
            key={ring.id}
            name={ring.name}
            price={ring.price}
            image={ring.image}
            buttonLabel="Add to basket"
            buttonIcon={<LuShoppingBag size={14} className="shrink-0" />}
          />
        ))}
      </div>
    </>
  );
}
