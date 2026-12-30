import { Suspense } from "react";
import { Header } from "@/component/common/Header";
import { CollectionHeroSection } from "@/component/ourcollection/collections/CollectionHeroSection";

async function CollectionContent({
  params,
  searchParams,
}: {
  params: Promise<{ collection: string }>;
  searchParams: Promise<{ img?: string }>;
}) {
  const [{ collection }, { img }] = await Promise.all([params, searchParams]);
  const initialImage =
    typeof img === "string" && img.startsWith("/rings/") ? img : undefined;

  return (
    <CollectionHeroSection
      key={`${collection}-${initialImage ?? ""}`}
      initialSlug={collection}
      initialImage={initialImage}
    />
  );
}

export default function CollectionRoute({
  params,
  searchParams,
}: {
  params: Promise<{ collection: string }>;
  searchParams: Promise<{ img?: string }>;
}) {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-cream-light p-2.5">
      <Header variant="light" />
      <Suspense
        fallback={
          <div className="min-h-[calc(100dvh-5rem)] w-full bg-cream-light" />
        }
      >
        <CollectionContent params={params} searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
