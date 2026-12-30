import Image from "next/image";
import type { RingCardProps } from "@/types/common";

export function RingCard({
  name,
  price,
  image,
  buttonLabel = "Configure",
  buttonIcon,
  className = "",
}: RingCardProps) {
  return (
    <div className={`flex h-full flex-col ${className}`}>
      <div className="group/img flex aspect-[0.75] items-center justify-center overflow-hidden rounded-sm bg-card-bg p-3 sm:p-6 lg:rounded-lg">
        <Image
          src={image}
          alt={name}
          width={220}
          height={220}
          draggable={false}
          className="pointer-events-none h-auto w-full object-contain transition-transform duration-500 ease-out group-hover/img:-translate-y-1.5 group-hover/img:scale-105"
        />
      </div>

      <div className="pt-5 text-lg font-medium text-card-title text-burgundy-dark md:text-xl">
        {name}
      </div>
      <div className="mt-auto pt-2.5 text-base font-normal text-body text-muted-text md:text-[0.9375rem]">
        {price}
      </div>

      <div className="pt-7.5">
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-burgundy/40 px-3 py-4 text-center text-xs font-normal text-burgundy text-nav-btn transition-colors hover:border-burgundy sm:gap-3 sm:px-7.5 sm:py-5.5 sm:text-base md:justify-between md:text-left"
        >
          <div>{buttonLabel}</div>
          {buttonIcon ?? (
            <Image
              src="/header/arrow-up-right.svg"
              alt=""
              width={9}
              height={9}
              className="h-2.5 w-2.5 shrink-0"
            />
          )}
        </button>
      </div>
    </div>
  );
}
