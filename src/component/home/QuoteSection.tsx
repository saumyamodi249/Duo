import Image from "next/image";

export function QuoteSection() {
  return (
    <section className="w-full px-2.5 py-20 md:px-8 md:py-28 lg:py-40">
      <div className="flex flex-col items-center gap-8 text-center md:gap-10">
        <Image
          src="/home/QuoteSection/quote.svg"
          alt=""
          width={60}
          height={48}
          className="h-auto w-12 md:w-16 lg:w-19.5"
        />

        <div className="max-w-212.75 text-[24px] font-medium text-section-title text-burgundy-dark md:text-[36px] lg:text-[48px]">
       What we have once enjoyed we can never lose. All that we love deeply becomes a part of us.
        </div>
      </div>
    </section>
  );
}
