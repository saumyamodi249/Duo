import { Footer } from "@/component/common/Footer";
import { FindStoreSection } from "@/component/location/FindStoreSection";
import { HeroSection } from "@/component/location/HeroSection";

export default function LocationPage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-cream p-2.5">
      <HeroSection />
      <FindStoreSection />
      <Footer />
    </main>
  );
}
