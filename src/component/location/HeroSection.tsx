import { PageHero } from "@/component/common/PageHero";

export function HeroSection() {
  return (
    <PageHero
      backgroundClassName="bg-[url('/moblie-img/location-hero-bg.svg')] md:bg-[url('/location/hero-bg.svg')]"
      contentClassName="pb-8.5"
      title={
        <>
          Find a <br className="md:hidden" />
          distributor <br className="hidden md:inline" />
          near you
        </>
      }
      description={
        <>
          Discover your nearest DUO distributor and explore our
          <br className="hidden md:inline" /> collections with expert guidance
          and personalised advice.
        </>
      }
    />
  );
}
