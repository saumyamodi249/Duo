import Image from "next/image";
import Link from "next/link";

export function HeroSectionCard() {
  return (
    <div className="flex w-full flex-col items-stretch gap-3 rounded-[12px] bg-cream p-2 text-burgundy min-[360px]:flex-row md:block md:w-52.5 md:px-1.25 md:pt-1.5 md:pb-3.25">
      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[8px] min-[360px]:aspect-auto min-[360px]:w-29 sm:w-31.5 md:w-full">
        <Image
          src="/moblie-img/home-hero-card.svg"
          alt="Our latest 2026 Collection"
          width={140}
          height={122}
          className="h-full w-full object-cover md:hidden"
        />
        <Image
          src="/home/HeroSectionCard/Rectangle 3.svg"
          alt="Our latest 2026 Collection"
          width={200}
          height={150}
          className="hidden h-auto w-full object-cover md:block"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between py-1 md:block md:py-0">
        <div className="px-1 text-[14px] font-medium text-nav-btn sm:text-[15px] md:mt-[14.5px] md:px-2">
          Our latest 2026
          <br />
          Collection
        </div>

        <Link
          href="/collections"
          className="mt-3 flex w-full cursor-pointer items-center justify-between gap-2 rounded-[8px] bg-burgundy px-4 py-3 text-[13px] font-medium text-cream text-nav-btn sm:px-5 sm:py-[13.5px] sm:text-[14px] md:mt-[18.5px]"
        >
          <div>Discover</div>
          <Image
            src="/common-assets/arrow-up-right.svg"
            alt=""
            width={9}
            height={9}
            className="h-2.5 w-2.5 shrink-0"
          />
        </Link>
      </div>
    </div>
  );
}
