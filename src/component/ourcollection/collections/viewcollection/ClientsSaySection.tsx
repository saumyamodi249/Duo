import Image from "next/image";
import { CLIENT_TESTIMONIALS } from "@/data/collections";

export function ClientsSaySection() {
  return (
    <section className="w-full px-2.5 pt-20 pb-16 md:px-8 md:pt-28 md:pb-20 lg:px-12.5 lg:pt-59.25 lg:pb-30">
      <div className="text-[36px] font-medium text-section-title text-burgundy-dark md:text-[40px] lg:text-[48px]">
        What clients say
      </div>

      <div className="mt-7.5 grid grid-cols-1 gap-5.5 md:mt-10 lg:grid-cols-3">
        {CLIENT_TESTIMONIALS.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-[12px] border border-testimonial-border p-7.5 md:p-9"
          >
            <div>
              <Image
                src="/collection/client-quote.svg"
                alt=""
                width={32}
                height={24}
                className="h-auto w-7"
              />

              <div className="py-10 text-[18px] font-medium text-card-title text-contact-text md:pt-14 md:pb-12 lg:pb-17 lg:text-[20px]">
                {item.quote}
              </div>
            </div>

            <div className="flex items-center gap-[11.5px]">
              {item.avatar ? (
                <Image
                  src={item.avatar}
                  alt={item.name}
                  width={48}
                  height={48}
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-client-avatar text-[15px] font-medium text-hero-text">
                  {item.initials}
                </div>
              )}

              <div className="flex flex-col">
                <div className="text-[18px] font-medium text-card-title text-burgundy-dark lg:text-[20px]">
                  {item.name}
                </div>
                <div className="pt-2.5 text-[16px] font-normal text-body text-muted-text lg:text-[15px]">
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
