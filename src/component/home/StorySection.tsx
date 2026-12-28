import Image from "next/image";

export function StorySection() {
  return (
    <section className="px-2.5 py-16 md:py-20 md:pl-8 md:pr-5 lg:pl-[51px] lg:pr-0 lg:-mr-1.25">
      <div className="relative flex w-full flex-col items-center justify-center md:min-h-[600px] lg:min-h-[640px]">
        {/* Mobile top photos */}
        <div className="relative z-10 mb-10 flex w-full items-start md:hidden">
          <Image
            src="/home/StorySection/craft-bench.svg"
            alt="Craftsmanship bench"
            width={240}
            height={160}
            className="w-[58%] aspect-[1.53] rounded-[6.46px] object-cover"
          />
          <Image
            src="/home/StorySection/craft-filing.svg"
            alt="Ring filing"
            width={140}
            height={140}
            className="-ml-8 mt-6 w-[42%] aspect-[0.85] rounded-[6.46px] object-cover"
          />
        </div>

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

        {/* Desktop & Tablet floating craftsmanship photos */}
        <div className="pointer-events-none hidden md:block">
          <Image
            src="/home/StorySection/craft-bench.svg"
            alt="Craftsmanship bench"
            width={240}
            height={160}
            className="absolute top-3 left-6 z-10 aspect-[1.53] w-[200px] rounded-[6.46px] object-cover lg:left-20 lg:w-[300px]"
          />
          <Image
            src="/home/StorySection/craft-filing.svg"
            alt="Ring filing"
            width={140}
            height={140}
            className="absolute top-6 right-12 aspect-[0.85] w-[120px] rounded-[6.46px] object-cover lg:right-38 lg:w-[160px]"
          />
          <Image
            src="/home/StorySection/craft-setting.svg"
            alt="Stone setting"
            width={150}
            height={160}
            className="absolute bottom-0 left-16 z-10 aspect-[0.85] w-[120px] rounded-[6.46px] object-cover lg:left-50 lg:w-[160px]"
          />
          <Image
            src="/home/StorySection/craft-soldering.svg"
            alt="Diamond inspection with tweezers"
            width={180}
            height={130}
            className="absolute top-148 left-32 aspect-[1.43] w-[180px] rounded-[6.46px] object-cover lg:left-65 lg:w-[260px]"
          />
          <Image
            src="/home/StorySection/craft-loupe.svg"
            alt="Diamond inspection with loupe"
            width={140}
            height={150}
            className="absolute top-140 right-48 aspect-[0.85] w-[110px] rounded-[6.46px] object-cover lg:right-85 lg:w-[140px]"
          />
          <Image
            src="/home/StorySection/craft-tweezers.svg"
            alt="Ring soldering"
            width={220}
            height={150}
            className="absolute bottom-12 right-0 aspect-[1.35] w-[190px] rounded-[6.46px] object-cover lg:w-[300px]"
          />
        </div>

        {/* Center content */}
        <div className="relative z-10 mx-auto flex w-full max-w-[800px] flex-col items-center gap-8 text-center md:gap-10">
          <div className="text-[32px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark md:text-[40px] lg:text-[48px]">
            Over 200 years of jewelry expertise to craft your wedding
          </div>

          <div className="w-full md:w-auto">
            <button
              type="button"
              className="inline-flex w-full cursor-pointer items-center justify-between rounded-[12px] bg-burgundy px-[30px] py-[20px] text-[15px] font-medium text-nav-tracked text-cream md:w-[340px]"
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
        <div className="relative z-10 mt-10 flex w-full flex-col md:hidden">
          <Image
            src="/home/StorySection/craft-tweezers.svg"
            alt="Ring soldering"
            width={220}
            height={150}
            className="-mr-5 ml-auto w-[48%] aspect-[1.35] rounded-[6.46px] object-cover"
          />
          <div className="mt-4 flex flex-col items-start">
            <Image
              src="/home/StorySection/craft-setting.svg"
              alt="Stone setting"
              width={150}
              height={160}
              className="z-10 w-[38%] aspect-[0.85] rounded-[6.46px] object-cover"
            />
            <Image
              src="/home/StorySection/craft-soldering.svg"
              alt="Diamond inspection with tweezers"
              width={180}
              height={130}
              className="-mt-10 ml-16 w-[56%] aspect-[1.43] rounded-[6.46px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
