import { Footer } from "@/component/common/Footer";
import { HeroSection } from "@/component/location/HeroSection";
import { Logos } from "@/component/location/Logos";
import { SearchBar } from "@/component/location/SearchBar";
import { StoreMap } from "@/component/location/StoreMap";
import { StoreResults } from "@/component/location/StoreResults";
import { LocationProvider } from "@/hooks/useFindStore";

export default function LocationPage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-cream p-2.5">
      <HeroSection />
      <LocationProvider>
        <SearchBar />
        <StoreMap />
        <Logos />
        <StoreResults />
      </LocationProvider>
      <Footer />
    </main>
  );
}
