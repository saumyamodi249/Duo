import Image from "next/image";
import { CLIENT_TESTIMONIALS } from "@/data/collections";

export function ClientsSaySection() {
  return (
    <section className="w-full px-5 pt-20 pb-16 md:px-8 md:pt-28 md:pb-20 lg:px-[50px] lg:pt-[237px] lg:pb-[120px]">
      <div className="text-[32px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark md:text-[40px] lg:text-[48px]">
        What clients say
      </div>

      <div className="mt-8 grid grid-cols-1 gap-[22px] md:mt-10 md:grid-cols-2 lg:grid-cols-3">
        {CLIENT_TESTIMONIALS.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-[12px] border border-testimonial-border p-6 md:p-[30px]"
          >
            <div>
              <Image
                src="/collection/client-quote.svg"
                alt=""
                width={32}
                height={24}
                className="h-auto w-7"
              />

              <div className="pt-[56px] pb-16 text-[18px] font-medium leading-[1.4] tracking-normal text-contact-text md:pb-24 lg:pb-[132px] lg:text-[20px]">
                {item.quote}
              </div>
            </div>

            <div className="flex items-center gap-[11.5px]">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-muted-text text-[15px] font-medium text-hero-text">
                {item.initials}
              </div>

              <div className="flex flex-col">
                <div className="text-[15px] font-medium leading-[1.4] tracking-normal text-burgundy-dark">
                  {item.name}
                </div>
                <div className="pt-[10px] text-[13px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text">
                  {item.city}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
