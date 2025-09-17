import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import getHeroContent from "@/lib/contentful/getHeroContent";
import { getDealers } from "@/lib/shedsuite/getDealers";
import { getMergedModels } from "@/lib/shedsuite/getModels";
import { getFlattenedSheds } from "@/lib/shedsuite/getSheds";
import { richTextOptions } from "@/lib/utils/heroRichTextOptions";
import { renderRichText } from "@/lib/utils/utils";
import { Suspense } from "react";
import InventoryClient from "../InventoryClient";
import { getContentfulDiscount } from "@/lib/contentful/getDiscount";
import { getSiteMetadata } from "@/lib/contentful/getMetadata";
import { buildMetadata } from "@/lib/utils/metadata";

export async function generateMetadata() {
  const siteMeta = await getSiteMetadata();

  const title = "Stock | Avery Buildings & Barns";
  const description = siteMeta.metaDescription || "";
  const ogImage = siteMeta.ogImageUrl;

  return buildMetadata({ title, description, ogImage });
}

export default async function ShopPage() {
  const [models, sheds, dealers, heroData, discount] = await Promise.all([
    getMergedModels(),
    getFlattenedSheds(),
    getDealers(),
    getHeroContent("In-Stock Buildings")(),
    getContentfulDiscount(),
  ]);

  return (
    <main>
      <Hero
        title={renderRichText(heroData?.title || "", richTextOptions)}
        subtitle={heroData?.subtitle || ""}
        align="center"
        backgroundClassName="bg-light-gray "
        backgroundImageUrl={
          heroData?.backgroundUrl || "/imgs/Garage-Building.jpg"
        }
        theme="light"
        variant="title"
        textCard={false}
        blendOverlay={true}
      />

      <Container className="-mt-12">
        <Suspense fallback={<div>Loading inventory...</div>}>
          <InventoryClient
            models={models}
            sheds={sheds}
            dealers={dealers}
            discount={discount}
          />
        </Suspense>
      </Container>
    </main>
  );
}
