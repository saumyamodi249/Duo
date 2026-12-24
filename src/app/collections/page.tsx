import { CollectionHeroSection } from "@/component/collections/CollectionHeroSection";
import { Footer } from "@/component/common/Footer";
import { Header } from "@/component/common/Header";

export default function CollectionsPage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-cream-light p-2.5">
      <Header variant="light" />
      <CollectionHeroSection />
      <Footer />
    </main>
  );
}
