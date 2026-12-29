import { Footer } from "@/component/common/Footer";
import { Form } from "@/component/contact/Form";
import { HeroSection } from "@/component/contact/HeroSection";

export default function ContactPage() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-cream-light p-2.5">
      <HeroSection />
      <Form />
      <Footer />
    </main>
  );
}
