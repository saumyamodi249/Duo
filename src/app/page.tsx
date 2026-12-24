import { BestSellingSection } from "@/component/home/BestSellingSection";
import { BrandSection } from "@/component/home/BrandSection";
import { ConfiguratorSection } from "@/component/home/ConfiguratorSection";
import { StorySection } from "@/component/home/StorySection";
import { HeroSection } from "@/component/home/HeroSection";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-hidden bg-cream p-2.5">
      <HeroSection />
      <BrandSection />
      <BestSellingSection />
      <ConfiguratorSection />
      <StorySection />
    </main>
  );
}
