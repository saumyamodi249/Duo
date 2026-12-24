import { Header } from "@/component/common/Header";
import { HeroSectionCard } from "./HeroSectionCard";

export function HeroSection() {
  return (
    <section className="relative flex min-h-[calc(100vh-1.25rem)] w-full flex-col justify-between overflow-hidden rounded-[10px] bg-neutral-900 bg-[url('/home/HeroSection/hero-bg.svg')] bg-cover bg-center text-hero-text">
      <Header />

      <div className="relative flex flex-1 items-center px-5 md:px-12.5">
        <div className="flex max-w-[665px] flex-col gap-5">
          <div className="text-[20px] font-medium leading-[1.4] text-hero-text">
            Made in Belgium
          </div>
          <h1 className="text-4xl sm:text-[74px] font-medium leading-none tracking-[-0.01em] text-hero-text">
            The perfect wedding ring to say yes!
          </h1>
          <p className="text-[20px] font-normal text-body-tracked text-hero-text">
            Create rings that reflect who you are,
            <br />
            at the heart of your story.
          </p>
        </div>
      </div>

      <div className="hidden md:block md:absolute md:bottom-[31px] md:right-12.5">
        <HeroSectionCard />
      </div>
    </section>
  );
}
