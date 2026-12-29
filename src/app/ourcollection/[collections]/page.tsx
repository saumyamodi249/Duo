import { Suspense } from "react";
import { Footer } from "@/component/common/Footer";
import { Header } from "@/component/common/Header";
import { CollectionHeroSection } from "@/component/ourcollection/collections/CollectionHeroSection";

async function CollectionsContent({
  params,
  searchParams,
}: {
  params: Promise<{ collections: string }>;
  searchParams: Promise<{ img?: string }>;
}) {
  const [{ collections }, { img }] = await Promise.all([params, searchParams]);
  const initialImage =
    typeof img === "string" && img.startsWith("/rings/") ? img : undefined;

  return (
    <CollectionHeroSection
      key={`${collections}-${initialImage ?? ""}`}
      initialSlug={collections}
      initialImage={initialImage}
    />
  );
}

export default function CollectionsRoute({
  params,
  searchParams,
}: {
  params: Promise<{ collections: string }>;
  searchParams: Promise<{ img?: string }>;
}) {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-cream-light p-2.5">
      <Header variant="light" />
      <Suspense fallback={null}>
        <CollectionsContent params={params} searchParams={searchParams} />
      </Suspense>
      <Footer />
    </main>
  );
}
