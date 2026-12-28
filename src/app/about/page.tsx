import { Footer } from "@/component/common/Footer";
import { HeroSection } from "@/component/aboutus/HeroSection";
import { HistorySection } from "@/component/aboutus/HistorySection";
import { StorySection } from "@/component/aboutus/StorySection";

export default function AboutPage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-cream p-2.5">
      <HeroSection />
      <StorySection />
      <HistorySection />
      <Footer />
    </main>
  );
}
