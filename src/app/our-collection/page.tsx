import { Footer } from "@/component/common/Footer";
import { Header } from "@/component/common/Header";
import { OurCollection } from "@/component/ourcollection/OurCollection";

export default function OurCollectionPage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-cream-light p-2.5">
      <Header variant="light" />
      <OurCollection />
      <Footer />
    </main>
  );
}
