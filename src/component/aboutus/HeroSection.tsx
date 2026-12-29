import { PageHero } from "@/component/common/PageHero";

export function HeroSection() {
  return (
    <PageHero
      backgroundClassName="bg-[url('/moblie-img/about-hero-bg.svg')] md:bg-[url('/aboutus/hero-bg.svg')]"
      contentClassName="pb-8.75"
      title={
        <>
          Our story began 200
          <br className="hidden md:inline" /> years ago
        </>
      }
      description={
        <>
          Jean-Baptiste founded a successful goldsmith workshop in
          <br className="hidden md:inline" /> Poperinge in 1810, which his son
          Florimond moved to
          <br className="hidden md:inline" /> Courtrai 50 years later.
        </>
      }
    />
  );
}
