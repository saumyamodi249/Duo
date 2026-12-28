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
    <div className={`flex flex-col ${className}`}>
      <div className="flex aspect-[0.75] items-center justify-center rounded-[4px] bg-card-bg p-3 sm:p-6 lg:rounded-[8px]">
        <Image
          src={image}
          alt={name}
          width={220}
          height={220}
          draggable={false}
          className="pointer-events-none h-auto w-full object-contain"
        />
      </div>

      <div className="pt-5 text-[18px] font-medium leading-[1.4] tracking-normal text-burgundy-dark md:text-[20px]">
        {name}
      </div>
      <div className="pt-2.5 text-[16px] font-normal text-body-tracked text-muted-text sm:text-[16px] md:text-[15px]">
        {price}
      </div>

      <div className="pt-[30px]">
        <button
          type="button"
          className="flex w-full cursor-pointer items-center justify-center gap-3 rounded-[12px] border border-burgundy/40 px-[30px] py-[22px] text-center text-[16px] font-normal text-burgundy text-nav-tracked transition-colors hover:border-burgundy md:justify-between md:text-left md:text-[15px]"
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
