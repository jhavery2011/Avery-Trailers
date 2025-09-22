import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import LoadingTrailer from "@/components/ui/LoadingTrailer";
import {
  getContentful,
  getSingleContentful,
} from "@/lib/contentful/getContentful";
import { Dealer } from "@/lib/contentful/types/Dealer";
import { Discount } from "@/lib/contentful/types/Discount";
import { Model } from "@/lib/contentful/types/Model";
import { SeoMetadata } from "@/lib/contentful/types/SEOMetadata";
import { Trailer } from "@/lib/contentful/types/Trailer";
import { buildMetadata } from "@/lib/utils/metadata";
import { Suspense } from "react";
import InventoryClient from "../InventoryClient";

export async function generateMetadata() {
  const siteMeta = await getSingleContentful<SeoMetadata>("seoMetadata");

  const title = "Stock | Avery Trailers";
  const description = siteMeta?.description || "";
  const ogImage = siteMeta?.ogImage;

  return buildMetadata({ title, description, ogImage });
}

export default async function ShopPage() {
  const [models, trailers, dealers, discount] = await Promise.all([
    getContentful<Model>("model"),
    getContentful<Trailer>("trailer"),
    getContentful<Dealer>("dealer"),
    getSingleContentful<Discount>("discount"),
  ]);

  return (
    <main>
      <Hero
        id="9Ax6I0coFCA1mGiYALNA5"
        align="center"
        backgroundClassName="bg-light-gray"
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
            discount={discount}
          />
        </Suspense>
      </Container>
    </main>
  );
}
