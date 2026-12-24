import { Footer } from "@/component/common/Footer";
import { BestSellingSection } from "@/component/home/BestSellingSection";
import { BrandSection } from "@/component/home/BrandSection";
import { ConfiguratorSection } from "@/component/home/ConfiguratorSection";
import { FaqSection } from "@/component/home/FaqSection";
import { FindStoreSection } from "@/component/home/FindStoreSection";
import { QuoteSection } from "@/component/home/QuoteSection";
import { StorySection } from "@/component/home/StorySection";
import { HeroSection } from "@/component/home/HeroSection";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-cream p-2.5">
      <HeroSection />
      <BrandSection />
      <BestSellingSection />
      <ConfiguratorSection />
      <StorySection />
      <FindStoreSection />
      <QuoteSection />
      <FaqSection />
      <Footer />
    </main>
  );
}
