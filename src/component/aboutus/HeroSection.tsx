import { PageHero } from "@/component/common/PageHero";
import { ABOUT_HERO_CONTENT } from "@/data/aboutus";

export function HeroSection() {
  return (
    <PageHero
      backgroundClassName="bg-[url('/moblie-img/about-hero-bg.webp')] md:bg-[url('/aboutus/hero-bg.webp')]"
      contentClassName="pb-8.75"
      title={
        <>
          {ABOUT_HERO_CONTENT.titleLine1}
          <br className="hidden md:inline" /> {ABOUT_HERO_CONTENT.titleLine2}
        </>
      }
      description={
        <>
          {ABOUT_HERO_CONTENT.descriptionLine1}
          <br className="hidden md:inline" />{" "}
          {ABOUT_HERO_CONTENT.descriptionLine2}
          <br className="hidden md:inline" />{" "}
          {ABOUT_HERO_CONTENT.descriptionLine3}
        </>
      }
    />
  );
}
