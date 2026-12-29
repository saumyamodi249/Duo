import { PageHero } from "@/component/common/PageHero";

export function HeroSection() {
  return (
    <PageHero
      backgroundClassName="bg-[url('/moblie-img/contact-hero-bg.svg')] md:bg-[url('/contact/hero-bg.svg')]"
      contentClassName="pb-7.25"
      title={
        <>
          Need advice?
          <br />
          We are here
        </>
      }
      description={
        <>
          Every love story is unique. Let DUO Alliances create the
          <br className="hidden lg:inline" /> perfect, custom rings to represent
          yours. Contact us today.
        </>
      }
    />
  );
}
