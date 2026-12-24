import Image from "next/image";

export function QuoteSection() {
  return (
    <section className="w-full px-5 py-40">
      <div className="flex flex-col items-center gap-10 text-center">
        <Image
          src="/home/QuoteSection/quote.svg"
          alt=""
          width={60}
          height={48}
          className="h-auto w-[78px]"
        />

        <div className="max-w-[851px] text-2xl md:text-[48px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark">
       What we have once enjoyed we can never lose. All that we love deeply becomes a part of us.
        </div>
      </div>
    </section>
  );
}
