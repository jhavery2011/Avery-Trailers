import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import LoadingTrailer from "@/components/ui/LoadingTrailer";
import {
  getContentful,
  getSingleContentful,
} from "@/lib/contentful/getContentful";
import { Dealer } from "@/lib/contentful/types/Dealer";
import { ModelList } from "@/lib/contentful/types/Model";
import { SeoMetadata } from "@/lib/contentful/types/SEOMetadata";
import { Trailer } from "@/lib/contentful/types/Trailer";
import { buildMetadata } from "@/lib/utils/metadata";
import { notFound } from "next/navigation";
import { inspect } from "node:util";
import { Suspense } from "react";
import InventoryClient from "../InventoryClient";

export async function generateMetadata() {
  const siteMeta = await getSingleContentful<SeoMetadata>("seoMetadata");

  const title = "Models | Avery Trailers";
  const description = siteMeta?.description || "";
  const ogImage = siteMeta?.ogImage;

  return buildMetadata({ title, description, ogImage });
}

export default async function ShopPage() {
  const [modelList, trailers, dealers] = await Promise.all([
    getSingleContentful<ModelList>("modelList"),
    getContentful<Trailer>("trailer"),
    getContentful<Dealer>("dealer"),
  ]);

  console.log(inspect(modelList, { depth: 3, maxArrayLength: 5 })); // Adjust depth as needed
  // console.log(modelList);

  const models = modelList?.models;

  if (!models) return notFound();

  return (
    <main>
      <Hero
        id="6brfwKh8QcV85OFNlGmIhU"
        align="center"
        backgroundClassName="bg-light-gray "
        theme="light"
        variant="title"
        textCard={false}
        blendOverlay={true}
      />

      <Container className="-mt-12">
        <Suspense fallback={<LoadingTrailer />}>
          <InventoryClient
            models={models}
            trailers={trailers}
            dealers={dealers}
          />
        </Suspense>
      </Container>
    </main>
  );
}
