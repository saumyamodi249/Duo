import Image from "next/image";

const CITIES_ROW_1 = ["Brussels", "Antwerp", "Gent", "Luik", "Namen"];
const CITIES_ROW_2 = ["Brussels", "Antwerp", "Gent", "Luik", "Namen", "Bergen"];

export function FindStoreSection() {
  return (
    <section className="w-full pt-20 md:pt-28 lg:pt-40">
      <div className="relative flex min-h-[calc(100vh-1.25rem)] w-full flex-col justify-between overflow-hidden rounded-[10px] bg-neutral-900 bg-[url('/moblie-img/home-find-store-bg.png')] bg-cover bg-center pt-11.25 pb-10 text-hero-text md:bg-[url('/home/FindStoreSection/find-store-bg.svg')]">
        <div className="px-2.5 text-center text-[24px] font-medium text-section-title text-hero-text md:text-[28px] lg:text-[32px]">
          Find a store near you
        </div>

        <div className="flex w-full flex-col overflow-hidden whitespace-nowrap select-none text-[40px] font-medium leading-tight tracking-[-0.01em] text-hero-text md:text-[72px] lg:text-[120px] lg:leading-[90px]">
          <div className="flex w-max animate-marquee-ltr gap-15 pr-16">
            {[...CITIES_ROW_1, ...CITIES_ROW_1].map((city, idx) => (
              <div key={`row1-${idx}`}>{city}</div>
            ))}
          </div>

          <div className="pt-9.25 pb-6.75">
            <div className="h-0 w-full border-t border-hero-text/50" />
          </div>
          
          <div className="flex w-max animate-marquee-rtl gap-15 pr-16">
            {[...CITIES_ROW_2, ...CITIES_ROW_2].map((city, idx) => (
              <div key={`row2-${idx}`}>{city}</div>
            ))}
          </div>
        </div>

        <div className="flex w-full justify-center px-2.5">
          <button
            type="button"
            className="inline-flex w-full cursor-pointer items-center justify-between rounded-[12px] bg-cream px-7.5 py-5.5 text-[15px] font-medium text-nav-btn text-burgundy md:w-78.25"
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
