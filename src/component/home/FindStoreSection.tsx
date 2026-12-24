import Image from "next/image";

const CITIES_ROW_1 = ["Brussels", "Antwerp", "Gent", "Luik", "Namen"];
const CITIES_ROW_2 = ["Brussels", "Antwerp", "Gent", "Luik", "Namen", "Bergen"];

export function FindStoreSection() {
  return (
    <section className="w-full pt-40">
      <div className="relative flex min-h-[calc(100vh-1.25rem)] w-full flex-col justify-between overflow-hidden rounded-[10px] bg-neutral-900 bg-[url('/home/FindStoreSection/find-store-bg.svg')] bg-cover bg-center pt-[45px] pb-[40px] text-hero-text">
        <div className="px-5 text-center text-[32px] font-medium leading-[1.1] tracking-[-0.01em] text-hero-text">
          Find a store near you
        </div>

        <div className="flex w-full flex-col overflow-hidden text-3xl sm:text-6xl lg:text-[120px] font-medium leading-tight lg:leading-[90px] tracking-[-0.01em] text-hero-text whitespace-nowrap select-none">
          <div className="flex w-max animate-marquee-ltr gap-15 pr-16">
            {[...CITIES_ROW_1, ...CITIES_ROW_1].map((city, idx) => (
              <div key={`row1-${idx}`}>{city}</div>
            ))}
          </div>

          <div className="pt-[37px] pb-[27px]">
            <div className="h-0 w-full border-t border-hero-text/50" />
          </div>
          
          <div className="flex w-max animate-marquee-rtl gap-15 pr-16">
            {[...CITIES_ROW_2, ...CITIES_ROW_2].map((city, idx) => (
              <div key={`row2-${idx}`}>{city}</div>
            ))}
          </div>
        </div>

        <div className="flex w-full justify-center px-5">
          <button
            type="button"
            className="inline-flex w-full sm:w-[313px] cursor-pointer items-center justify-between rounded-[12px] bg-cream px-[30px] py-[22px] text-[15px] font-medium text-nav-tracked text-burgundy"
          >
            <div>Find a store</div>
            <Image
              src="/header/arrow-up-right.svg"
              alt=""
              width={9}
              height={9}
              className="h-2.5 w-2.5"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
