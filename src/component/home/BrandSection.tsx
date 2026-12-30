import { BRAND_CONTENT } from "@/data/home";

export function BrandSection() {
  return (
    <section className="w-full px-2.5 pt-20 md:px-8 md:pt-25 lg:px-12.5 lg:pt-40">
      <div className="flex flex-col justify-between gap-7.5 md:gap-6 lg:flex-row lg:items-end lg:gap-4">
        <div className="max-w-218.375 text-4xl font-medium text-section-title text-burgundy-dark md:text-[2.625rem] lg:text-5xl">
          {BRAND_CONTENT.title}
        </div>

        <div className="max-w-78.5 text-base font-normal text-body text-muted-text lg:text-[0.9375rem]">
          {BRAND_CONTENT.description}
        </div>
      </div>
    </section>
  );
}
