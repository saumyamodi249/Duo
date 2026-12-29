import Image from "next/image";

export function ConfiguratorSection() {
  return (
    <section className="w-full">
      <div className="rounded-[18px] bg-burgundy p-1.25 md:p-2.5 lg:h-[calc(100vh-1.25rem)]">
        <div className="flex h-full flex-col gap-4.5 md:gap-8 lg:flex-row lg:gap-42">
          {/* TEXT SECTION */}
          <div className="flex w-full flex-col justify-between px-[15px] py-[25px] md:px-8 md:py-8 lg:w-1/2 lg:flex-1 lg:py-10 lg:pl-10 lg:pr-0">
            <div>
              <div className="text-[36px] font-medium text-section-title text-cream md:text-[40px] lg:text-[48px]">
                Design your custom ring with our 3D Configurator
              </div>

              <div className="pt-5 text-[16px] font-normal text-body text-rose-soft md:pt-5 md:text-[18px] lg:text-[20px]">
                Create your ring to your exact specifications. Design your ring
                in 5 simple steps, then book an appointment with one of our
                retailers to discuss it.
              </div>
            </div>

            <div className="w-full pt-7.5 md:w-auto md:pt-10">
              <button
                type="button"
                className="inline-flex w-full cursor-pointer items-center justify-between rounded-[12px] border border-rose-border px-7.5 py-5 text-[16px] font-medium text-cream md:w-78.25"
              >
                <div>Start my creation</div>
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

          {/* IMAGE SECTION */}
          <div className="mt-2 aspect-square w-full overflow-hidden rounded-[12px] md:mt-4 md:aspect-[1.4] lg:mt-0 lg:aspect-auto lg:h-full lg:w-1/2">
            <Image
              src="/moblie-img/home-configurator-ring.svg"
              alt="Custom ring"
              width={360}
              height={339}
              className="h-full w-full object-cover md:hidden"
            />
            <Image
              src="/home/ConfiguratorSection/RoseRing.svg"
              alt="Custom ring"
              width={600}
              height={600}
              className="hidden h-full w-full object-cover md:block"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
