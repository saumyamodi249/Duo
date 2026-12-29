import Image from "next/image";

export function StorySection() {
  return (
    <section className="px-2.5 py-20 md:pl-8 md:pr-5 lg:pl-12.75 lg:pr-0 lg:-mr-1.25">
      <div className="relative flex w-full flex-col items-center justify-center md:min-h-150 lg:min-h-160">
        {/* Mobile top photos */}
        <div className="relative z-20 mb-10 flex w-full items-start px-2.5 md:hidden">
          <Image
            src="/moblie-img/home-story-craft-bench.svg"
            alt="Craftsmanship bench"
            width={228}
            height={148}
            className="w-[65%] aspect-[228/148] shrink-0 rounded-[4.27px] object-cover"
          />
          <Image
            src="/moblie-img/home-story-craft-filing.svg"
            alt="Ring filing"
            width={144}
            height={168}
            className="-ml-[10%] mt-8 w-[41%] aspect-[144/168] shrink-0 rounded-[4.27px] object-cover"
          />
        </div>

        {/* Center interlocking rings watermark (tablet & desktop) */}
        <div className="pointer-events-none absolute inset-0 hidden items-center justify-center md:flex">
          <Image
            src="/home/StorySection/story-rings-bg.svg"
            alt=""
            width={912}
            height={634}
            className="h-auto w-full max-w-228 max-h-237.5 object-contain"
          />
        </div>

        {/* Desktop & Tablet floating craftsmanship photos */}
        <div className="pointer-events-none hidden md:block">
          <Image
            src="/home/StorySection/craft-bench.svg"
            alt="Craftsmanship bench"
            width={240}
            height={160}
            className="absolute top-3 left-6 z-10 aspect-[1.53] w-50 rounded-[6.46px] object-cover lg:left-20 lg:w-75"
          />
          <Image
            src="/home/StorySection/craft-filing.svg"
            alt="Ring filing"
            width={140}
            height={140}
            className="absolute top-6 right-12 aspect-[0.85] w-30 rounded-[6.46px] object-cover lg:right-38 lg:w-40"
          />
          <Image
            src="/home/StorySection/craft-setting.svg"
            alt="Stone setting"
            width={150}
            height={160}
            className="absolute bottom-0 left-16 z-10 aspect-[0.85] w-30 rounded-[6.46px] object-cover lg:left-28 xl:left-50 lg:w-40"
          />
          <Image
            src="/home/StorySection/craft-soldering.svg"
            alt="Diamond inspection with tweezers"
            width={180}
            height={130}
            className="absolute top-148 left-32 aspect-[1.43] w-45 rounded-[6.46px] object-cover lg:left-44 xl:left-65 lg:w-65"
          />
          <Image
            src="/home/StorySection/craft-loupe.svg"
            alt="Diamond inspection with loupe"
            width={140}
            height={150}
            className="absolute top-140 right-48 aspect-[0.85] w-27.5 rounded-[6.46px] object-cover lg:right-52 xl:right-85 lg:w-35"
          />
          <Image
            src="/home/StorySection/craft-tweezers.svg"
            alt="Ring soldering"
            width={220}
            height={150}
            className="absolute bottom-12 right-0 aspect-[1.35] w-47.5 rounded-[6.46px] object-cover md:-right-7.5 lg:-right-1.25 lg:w-75"
          />
        </div>

        {/* Center content */}
        <div className="relative z-10 mx-auto flex w-full max-w-200 flex-col items-center gap-[30px] text-center md:gap-10">
          {/* Mobile interlocking rings watermark */}
          <div className="pointer-events-none absolute -inset-x-2.5 top-1/2 z-0 flex -translate-y-[43%] items-center justify-center md:hidden">
            <Image
              src="/moblie-img/home-story-rings-bg.svg"
              alt=""
              width={390}
              height={398}
              className="h-auto w-[130%] max-w-none object-contain"
            />
          </div>

          <div className="relative z-10 w-full max-w-[330px] text-center text-[36px] font-medium text-section-title text-burgundy-dark md:max-w-full md:text-[40px] lg:text-[48px]">
            Over 200 years of jewelry expertise to craft your wedding
          </div>

          <div className="relative z-10 w-full md:w-auto">
            <button
              type="button"
              className="inline-flex w-full cursor-pointer items-center justify-between rounded-[12px] bg-burgundy px-7.5 py-5 text-[15px] font-medium text-nav-btn text-cream md:w-85"
            >
              <div>Discover our story</div>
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

        {/* Mobile bottom photos */}
        <div className="relative z-20 mt-10 flex w-full flex-col md:hidden">
          <Image
            src="/moblie-img/home-story-craft-tweezers.svg"
            alt="Ring soldering"
            width={162}
            height={148}
            className="mt-14 -mr-5 ml-auto w-[46%] aspect-[162/148] rounded-[4.27px] object-cover"
          />
          <div className="-mt-16 flex flex-col items-start">
            <Image
              src="/moblie-img/home-story-craft-setting.svg"
              alt="Stone setting"
              width={140}
              height={164}
              className="z-10 w-[40%] aspect-[140/164] rounded-[4.27px] object-cover"
            />
            <Image
              src="/moblie-img/home-story-craft-soldering.svg"
              alt="Diamond inspection with tweezers"
              width={199}
              height={141}
              className="relative z-20 -mt-16 ml-[20%] w-[56%] aspect-[199/141] rounded-[4.27px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
