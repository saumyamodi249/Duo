import { Suspense } from "react";
import { ViewCollectionPage } from "@/component/ourcollection/collections/viewcollection/ViewCollectionPage";
import { Footer } from "@/component/common/Footer";
import { Header } from "@/component/common/Header";

async function ViewCollectionContent({
  params,
}: {
  params: Promise<{ collection: string; viewCollection: string }>;
}) {
  const { viewCollection } = await params;
  return <ViewCollectionPage collectionSlug={viewCollection} />;
}

export default function ViewCollectionRoute({
  params,
}: {
  params: Promise<{ collection: string; viewCollection: string }>;
}) {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-cream-light p-2.5">
      <Header variant="light" />
      <Suspense fallback={null}>
        <ViewCollectionContent params={params} />
      </Suspense>
      <Footer />
    </main>
  );
}
