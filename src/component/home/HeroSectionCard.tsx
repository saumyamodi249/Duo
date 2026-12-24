import Image from "next/image";

export function HeroSectionCard() {
  return (
    <div className="w-[210px] rounded-[12px] bg-cream px-[5px] pt-[6px] pb-[13px] text-burgundy">
      <div className="overflow-hidden rounded-[8px]">
        <Image
          src="/home/HeroSectionCard/Rectangle 3.svg"
          alt="Our latest 2026 Collection"
          width={200}
          height={150}
          className="h-auto w-full object-cover"
        />
      </div>

      <div className="mt-[14.5px] px-2 text-[15px] font-medium text-nav-tracked">
        Our latest 2026
        <br />
        Collection
      </div>

      <button
        type="button"
        className="mt-[18.5px] flex w-full cursor-pointer items-center justify-between rounded-[8px] bg-burgundy px-5 py-[13.5px] text-[14px] font-medium text-cream text-nav-tracked"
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
  );
}
