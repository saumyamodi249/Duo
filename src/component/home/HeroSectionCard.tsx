import Image from "next/image";

export function HeroSectionCard() {
  return (
    <div className="flex w-full flex-row items-stretch gap-3 rounded-[12px] bg-cream p-[8px] text-burgundy md:block md:w-[210px] md:px-[5px] md:pt-[6px] md:pb-[13px]">
      <div className="w-[126px] shrink-0 overflow-hidden rounded-[8px] md:w-full">
        <Image
          src="/home/HeroSectionCard/Rectangle 3.svg"
          alt="Our latest 2026 Collection"
          width={200}
          height={150}
          className="h-full w-full object-cover md:h-auto"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between py-1 md:block md:py-0">
        <div className="px-1 text-[15px] font-medium text-nav-tracked md:mt-[14.5px] md:px-2">
          Our latest 2026
          <br />
          Collection
        </div>

        <button
          type="button"
          className="mt-3 flex w-full cursor-pointer items-center justify-between rounded-[8px] bg-burgundy px-5 py-[13.5px] text-[14px] font-medium text-cream text-nav-tracked md:mt-[18.5px]"
        >
          <div>Discover</div>
          <Image
            src="/common-assets/arrow-up-right.svg"
            alt=""
            width={9}
            height={9}
            className="h-2.5 w-2.5"
          />
        </button>
      </div>
    </div>
  );
}
