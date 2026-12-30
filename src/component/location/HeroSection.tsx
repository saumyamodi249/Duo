import { PageHero } from "@/component/common/PageHero";
import { LOCATION_HERO_CONTENT } from "@/data/location";

export function HeroSection() {
  return (
    <PageHero
      backgroundClassName="bg-[url('/moblie-img/location-hero-bg.webp')] md:bg-[url('/location/hero-bg.webp')]"
      contentClassName="pb-8.5"
      title={
        <>
          {LOCATION_HERO_CONTENT.titleLine1} <br className="md:hidden" />
          {LOCATION_HERO_CONTENT.titleLine2}{" "}
          <br className="hidden md:inline" />
          {LOCATION_HERO_CONTENT.titleLine3}
        </>
      }
      description={
        <>
          {LOCATION_HERO_CONTENT.descriptionLine1}
          <br className="hidden md:inline" />{" "}
          {LOCATION_HERO_CONTENT.descriptionLine2}
        </>
      }
    />
  );
}
