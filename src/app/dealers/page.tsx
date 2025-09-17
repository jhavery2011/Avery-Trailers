import CTASection from "@/components/sections/cta/CTASection";
import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import { getDealers } from "@/lib/shedsuite/getDealers";
import DealersClient from "./DealersClient";
import getHeroContent from "@/lib/contentful/getHeroContent";
import { renderRichText } from "@/lib/utils/utils";
import { richTextOptions } from "@/lib/utils/heroRichTextOptions";
import { getSiteMetadata } from "@/lib/contentful/getMetadata";
import { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const siteMeta = await getSiteMetadata(); // site-wide defaults

  return {
    title: "Dealers | Avery Buildings & Barns",
    description: siteMeta.metaDescription || "",
    openGraph: {
      title: "Dealers | Avery Buildings & Barns",
      description: siteMeta.metaDescription || "",
      images: siteMeta.ogImageUrl ? [{ url: siteMeta.ogImageUrl }] : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Dealers | Avery Buildings & Barns",
      description: siteMeta.metaDescription || "",
      images: siteMeta.ogImageUrl ? [siteMeta.ogImageUrl] : [],
    },
  };
}

export default async function Dealers() {
  const [dealers, heroData] = await Promise.all([
    getDealers(),
    getHeroContent("Dealers Page Hero")(),
  ]);

  return (
    <>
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
      <section className="mb-24 -mt-6">
        <Container>
          <DealersClient dealers={dealers} />
        </Container>
      </section>
      <CTASection />
    </>
  );
}
