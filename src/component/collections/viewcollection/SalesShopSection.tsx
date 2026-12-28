import Image from "next/image";
import { SALES_SHOPS } from "@/data/collections";

export function SalesShopSection() {
  return (
    <section className="-mx-2.5 bg-burgundy-dark px-[30px] py-16 md:px-[42px] md:py-24 lg:px-[60px] lg:py-[120px]">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div className="text-[32px] font-medium leading-[1.1] tracking-[-0.01em] text-cream md:text-[40px] lg:text-[48px]">
          Sales shope
        </div>

        <button
          type="button"
          className="inline-flex w-full max-w-[313px] cursor-pointer items-center py-5 px-[30px] justify-between gap-3 rounded-[12px] border border-rose-border  text-[15px] font-medium text-cream text-nav-tracked md:w-[313px]"
        >
          <div>Find a store</div>
          <Image
            src="/common-assets/arrow-up-right.svg"
            alt=""
            width={9}
            height={9}


            className="h-2.5 w-2.5 shrink-0"
          />
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SALES_SHOPS.map((shop) => (
          <div key={shop.id} className="flex flex-col">
            <div className="aspect-[1.2] w-full overflow-hidden rounded-[8px] bg-burgundy-dark">
              <Image
                src={shop.image}
                alt={shop.name}
                width={420}
                height={350}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="pt-5 text-[18px] font-medium leading-[1.4] text-cream md:text-[20px]">
              {shop.name}
            </div>
            <div className="pt-1.5 text-[15px] font-normal text-body-tracked text-footer-muted">
              {shop.address}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
