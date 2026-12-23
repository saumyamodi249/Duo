import { BestSellingSection } from "@/component/home/BestSellingSection";
import { BrandSection } from "@/component/home/BrandSection";
import { HeroSection } from "@/component/home/HeroSection";

export default function HomePage() {
  return (
    <main className="min-h-screen w-full bg-cream p-2.5">
      <HeroSection />
      <BrandSection />
      <BestSellingSection />
    </main>
  );
}
