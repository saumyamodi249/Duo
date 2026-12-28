import { Header } from "@/component/common/Header";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-1.25rem)] w-full flex-col justify-between overflow-hidden rounded-[12px] bg-neutral-900 bg-[url('/contact/hero-bg.svg')] bg-cover bg-center text-hero-text">
      <Header />

      <div className="relative flex flex-1 items-end px-2.5 pb-[29px] pt-16 md:px-8 md:pb-[31px] md:pt-12 lg:items-center lg:px-12.5 lg:pb-0 lg:pt-0">
        <div className="flex max-w-[665px] flex-col gap-[15px] md:gap-5">
          <h1 className="text-[50px] font-medium leading-none tracking-[-0.01em] text-hero-text md:text-[60px] lg:text-[74px]">
            Need advice?
            <br />
            We are here
          </h1>
          <p className="text-[18px] font-normal text-body-tracked text-hero-text lg:text-[20px]">
            Every love story is unique. Let DUO Alliances create the
            <br className="hidden lg:inline" /> perfect, custom rings to
            represent yours. Contact us today.
          </p>
        </div>
      </div>
    </section>
  );
}
