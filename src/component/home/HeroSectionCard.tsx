import Image from "next/image";
import Link from "next/link";
import { HERO_CARD_CONTENT } from "@/data/home";

export function HeroSectionCard() {
  return (
    <div className="flex w-full flex-row items-stretch gap-3 rounded-xl bg-cream p-2 text-burgundy md:block md:w-52.5 md:px-1.25 md:pt-1.5 md:pb-3.25">
      <div className="w-28 shrink-0 overflow-hidden rounded-lg min-[22.5rem]:w-29 sm:w-31.5 md:w-full">
        <Image
          src="/moblie-img/home-hero-card.webp"
          alt={HERO_CARD_CONTENT.imageAlt}
          width={140}
          height={122}
          className="h-full w-full object-cover md:hidden"
        />
        <Image
          src="/home/HeroSectionCard/Rectangle 3.webp"
          alt={HERO_CARD_CONTENT.imageAlt}
          width={200}
          height={150}
          className="hidden h-auto w-full object-cover md:block"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between py-1 md:block md:py-0">
        <div className="px-1 text-sm font-medium text-nav-btn sm:text-[0.9375rem] md:mt-[14.5px] md:mb-[18.5px] md:px-2">
          {HERO_CARD_CONTENT.titleLine1}
          <br />
          {HERO_CARD_CONTENT.titleLine2}
        </div>

        <Link
          href="/our-collection/collection"
          className="mt-3 flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg bg-burgundy px-4 py-3 text-[0.8125rem] font-medium text-cream text-nav-btn sm:px-5 sm:py-[13.5px] sm:text-sm md:mt-0"
        >
          <div>{HERO_CARD_CONTENT.cta}</div>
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
