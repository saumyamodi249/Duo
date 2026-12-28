import Image from "next/image";
import { Header } from "@/component/common/Header";
import { HeroSectionCard } from "./HeroSectionCard";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-1.25rem)] w-full flex-col justify-between overflow-hidden rounded-[10px] bg-neutral-900 bg-[url('/home/HeroSection/hero-bg.svg')] bg-cover bg-center text-hero-text">
      <Header />

      <div className="relative flex flex-1 items-end px-2.5 pb-[26px] pt-16 md:items-end md:px-8 md:pb-[31px] md:pt-12 lg:items-center lg:px-12.5 lg:pb-0 lg:pt-0">
        <div className="flex w-full flex-col md:flex-row md:items-end md:justify-between md:gap-8 lg:block lg:max-w-[665px]">
          <div className="flex flex-col md:flex-1">
            <div className="flex flex-col gap-[15px] md:gap-5">
              <div className="hidden text-[18px] font-medium leading-[1.4] text-hero-text md:block lg:text-[20px]">
                Made in Belgium
              </div>
              <h1 className="text-[50px] font-medium leading-none tracking-[-0.01em] text-hero-text md:text-[52px] lg:text-[74px]">
                The perfect wedding ring to say yes!
              </h1>
              <p className="text-[18px] font-normal text-body-tracked text-hero-text lg:text-[20px]">
                Create rings that reflect who you are,
                <br className="hidden md:inline" /> at the heart of your story.
              </p>
            </div>

            <button
              type="button"
              className="mt-[30px] flex w-full cursor-pointer items-center justify-between rounded-[8px] bg-cream px-5 py-4 text-[15px] font-medium text-body-tracked text-burgundy md:w-[260px] lg:hidden"
            >
              <div>Start my creation</div>
              <Image
                src="/header/arrow-up-right.svg"
                alt=""
                width={9}
                height={9}
                className="h-2.5 w-2.5"
              />
            </button>
          </div>

          <div className="mt-[30px] md:mt-0 md:shrink-0 lg:hidden">
            <HeroSectionCard />
          </div>
        </div>
      </div>

      <div className="hidden lg:absolute lg:bottom-[31px] lg:right-12.5 lg:block">
        <HeroSectionCard />
      </div>
    </section>
  );
}
