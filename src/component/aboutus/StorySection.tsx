import Image from "next/image";

export function StorySection() {
  return (
    <section className="mx-auto w-full max-w-[1096px] px-2.5 py-[80px] md:px-8 md:py-30 lg:px-0">
      <h2 className="text-[36px] font-medium leading-[1.1] tracking-[-0.01em] text-burgundy-dark md:text-[38px] lg:text-[48px]">
        The DUO story began over 200 years ago in Belgium. Today, it blends
        craftsmanship and innovation to create meaningful wedding rings.
      </h2>

      <div className="mt-[30px] flex flex-col-reverse gap-[40px] md:mt-[48px] md:flex-row md:items-start md:justify-between md:gap-[30px] lg:mt-[60px]">
        <div className="flex w-full shrink-0 justify-center md:w-[38%] md:max-w-[424px] lg:w-[424px]">
          <Image
            src="/aboutus/workshop.svg"
            alt="DUO historic goldsmith workshop"
            width={424}
            height={255}
            className="h-auto w-full rounded-[12px] object-cover"
          />
        </div>

        <div className="flex flex-1 flex-col gap-[24px] md:max-w-[538px] lg:gap-[30px]">
          <p className="text-[18px] font-medium leading-[1.4] tracking-[-0.01em] text-burgundy-dark md:text-[19px] lg:text-[24px]">
            Since 1810, generation after generation has continued to refine and
            grow this unique expertise. From silver craftsmanship to gold
            jewellery, the family’s know-how has been passed down with care and
            precision, always guided by a deep respect for detail and quality.
          </p>

          <p className="text-[16px] font-normal leading-[1.4] tracking-[0.02em] text-muted-text md:text-[14px] lg:text-[15px]">
            Today, DUO wedding rings are designed and crafted in Belgium,
            combining traditional artisanal skills with modern techniques. Each
            ring is made from carefully selected 18-carat gold and often set
            with high-quality diamonds, ensuring both durability and elegance.
            Behind every creation lies the same philosophy: to transform a
            symbolic object into a lasting memory. A wedding ring is more than
            jewellery, it is a personal story, shaped by time, emotion, and
            commitment, and made to be worn every day of a lifetime.
          </p>
        </div>
      </div>
    </section>
  );
}
