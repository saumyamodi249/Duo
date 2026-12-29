import Image from "next/image";

export function StorySection() {
  return (
    <section className="mx-auto w-full max-w-274 px-2.5 py-20 md:px-8 md:py-30 lg:px-0">
      <h2 className="text-[36px] font-medium text-section-title text-burgundy-dark md:text-[38px] lg:text-[48px]">
        The DUO story began over 200 years ago in Belgium. Today, it blends
        craftsmanship and innovation to create meaningful wedding rings.
      </h2>

      <div className="mt-7.5 flex flex-col-reverse gap-10 md:mt-12 md:flex-row md:items-start md:justify-between md:gap-7.5 lg:mt-15">
        <div className="flex w-full shrink-0 justify-center md:w-[38%] md:max-w-106 lg:w-106">
          <Image
            src="/moblie-img/about-workshop.svg"
            alt="DUO historic goldsmith workshop"
            width={350}
            height={255}
            className="h-auto w-full rounded-[12px] object-cover md:hidden"
          />
          <Image
            src="/aboutus/workshop.svg"
            alt="DUO historic goldsmith workshop"
            width={424}
            height={255}
            className="hidden h-auto w-full rounded-[12px] object-cover md:block"
          />
        </div>

        <div className="flex flex-1 flex-col gap-6 md:max-w-134.5 lg:gap-7.5">
          <p className="text-[18px] font-medium text-subheading text-burgundy-dark md:text-[19px] lg:text-[24px]">
            Since 1810, generation after generation has continued to refine and
            grow this unique expertise. From silver craftsmanship to gold
            jewellery, the family’s know-how has been passed down with care and
            precision, always guided by a deep respect for detail and quality.
          </p>

          <p className="text-[16px] font-normal text-body text-muted-text md:text-[14px] lg:text-[15px]">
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
