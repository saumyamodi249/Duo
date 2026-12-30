import { PageHero } from "@/component/common/PageHero";
import { CONTACT_HERO_CONTENT } from "@/data/contact";

export function HeroSection() {
  return (
    <PageHero
      backgroundClassName="bg-[url('/moblie-img/contact-hero-bg.webp')] md:bg-[url('/contact/hero-bg.webp')]"
      contentClassName="pb-7.25"
      title={
        <>
          {CONTACT_HERO_CONTENT.titleLine1}
          <br />
          {CONTACT_HERO_CONTENT.titleLine2}
        </>
      }
      description={
        <>
          {CONTACT_HERO_CONTENT.descriptionLine1}
          <br className="hidden lg:inline" />{" "}
          {CONTACT_HERO_CONTENT.descriptionLine2}
        </>
      }
    />
  );
}
