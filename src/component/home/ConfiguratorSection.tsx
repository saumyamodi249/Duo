import Image from "next/image";

export function ConfiguratorSection() {
  return (
    <section className="w-full">
      <div className="rounded-[18px] bg-burgundy p-2.5 lg:h-[calc(100vh-1.25rem)]">
        <div className="flex h-full flex-col gap-8 lg:flex-row lg:gap-42">
          {/* TEXT SECTION */}
          <div className="flex w-full flex-col justify-between py-10 pl-10 lg:w-[1/2] lg:flex-1">
            <div>
              <div className="text-[48px] font-medium leading-[1.1] tracking-[-0.01em] text-cream">
                Design your custom ring with our 3D Configurator
              </div>

              <div className="pt-5 text-[20px] font-normal text-body-tracked text-rose-soft">
                Create your ring to your exact specifications. Design your ring
                in 5 simple steps, then book an appointment with one of our
                retailers to discuss it.
              </div>
            </div>

            <div className="pt-10 w-full sm:w-auto">
              <button
                type="button"
                className="inline-flex w-full sm:w-[313px] cursor-pointer items-center justify-between rounded-[12px] border border-rose-border px-[30px] py-[20px] text-[15px] font-medium text-cream"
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
          <div className="mt-8 lg:mt-0 h-full w-full lg:w-1/2 overflow-hidden rounded-[12px]">
            <Image
              src="/home/ConfiguratorSection/RoseRing.svg"
              alt="Custom ring"
              width={600}
              height={600}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
