import { Header } from "@/component/common/Header";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-1.25rem)] w-full flex-col justify-between overflow-hidden rounded-[12px] bg-neutral-900 bg-[url('/contact/hero-bg.svg')] bg-cover bg-center text-hero-text">
      <Header />

      <div className="relative flex flex-1 items-center px-5 md:px-12.5">
        <div className="flex max-w-[665px] flex-col gap-5">
          <h1 className="text-4xl sm:text-[74px] font-medium leading-none tracking-[-0.01em] text-hero-text">
            Need advice?
            <br />
            We are here
          </h1>
          <p className="text-[20px] font-normal text-body-tracked text-hero-text">
            Every love story is unique. Let DUO Alliances create the
            <br />
            perfect, custom rings to represent yours. Contact us today.
          </p>
        </div>
      </div>
    </section>
  );
}
