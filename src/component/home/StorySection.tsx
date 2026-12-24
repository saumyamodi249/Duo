import Image from "next/image";

export function StorySection() {
  return (
    <section className="py-20 pl-5 md:pl-[51px] -mr-1.25">
      <div className="relative flex min-h-[640px] w-full items-center justify-center">
        {/* Center interlocking rings watermark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <Image
            src="/home/StorySection/story-rings-bg.svg"
            alt=""
            width={912}
            height={634}
            className="h-auto w-full max-w-[912px] max-h-[950px] object-contain"
          />
        </div>

        {/* Floating craftsmanship photos */}
        <div className="pointer-events-none">
          <Image
            src="/home/StorySection/craft-bench.svg"
            alt="Craftsmanship bench"
            width={240}
            height={160}
            className="absolute top-3 left-0 md:left-20 z-10 w-[130px] md:w-[300px] aspect-[1.53] rounded-[6.46px] object-cover"
          />
          <Image
            src="/home/StorySection/craft-filing.svg"
            alt="Ring filing"
            width={140}
            height={140}
            className="absolute top-6 md:top-6 right-4 md:right-38 w-[80px] md:w-[160px] aspect-[0.85] rounded-[6.46px] object-cover"
          />
          <Image
            src="/home/StorySection/craft-setting.svg"
            alt="Stone setting"
            width={150}
            height={160}
            className="absolute bottom-0 left-2 md:left-50 z-10 w-[85px] md:w-[160px] aspect-[0.85] rounded-[6.46px] object-cover"
          />
          <Image
            src="/home/StorySection/craft-soldering.svg"
            alt="Diamond inspection with tweezers"
            width={180}
            height={130}
            className="absolute top-148 left-16 md:left-65 w-[125px] md:w-[260px] aspect-[1.43] rounded-[6.46px] object-cover"
          />
          <Image
            src="/home/StorySection/craft-loupe.svg"
            alt="Diamond inspection with loupe"
            width={140}
            height={150}
            className="absolute top-140 right-36 md:right-85 w-[80px] md:w-[140px] aspect-[0.85] rounded-[6.46px] object-cover"
          />
          <Image
            src="/home/StorySection/craft-tweezers.svg"
            alt="Ring soldering"
            width={220}
            height={150}
            className="absolute bottom-12 md:bottom-12 right-0 w-[120px] md:w-[300px] aspect-[1.35] rounded-[6.46px] object-cover"
          />
        </div>

        {/* Center content */}
        <div className="relative z-10 mx-auto flex max-w-[800px] flex-col items-center gap-10  text-center">
          <div className="text-3xl md:text-[48px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark">
            Over 200 years of jewelry expertise to craft your wedding
          </div>

          <div>
            <button
              type="button"
              className="inline-flex w-full sm:w-[340px] cursor-pointer items-center justify-between rounded-[12px] bg-burgundy px-[30px] py-[20px] text-[15px] font-medium text-nav-tracked text-cream"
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
      </div>
    </section>
  );
}
