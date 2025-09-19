import CTASection from "@/components/sections/cta/CTASection";
import HeroSection from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import {
  getContentful,
  getSingleContentful,
} from "@/lib/contentful/getContentful";
import { Dealer } from "@/lib/contentful/types/Dealer";
import { SeoMetadata } from "@/lib/contentful/types/SEOMetadata";
import { Metadata } from "next";
import DealersClient from "./DealersClient";

export async function generateMetadata(): Promise<Metadata> {
  const siteMeta = await getSingleContentful<SeoMetadata>("seoMetadata"); // site-wide defaults

  return {
    title: "Dealers | Avery Buildings & Barns",
    description: siteMeta?.description || "",
    openGraph: {
      title: "Dealers | Avery Buildings & Barns",
      description: siteMeta?.description || "",
      images: siteMeta?.ogImage ? [{ url: siteMeta?.ogImage }] : [],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "Dealers | Avery Buildings & Barns",
      description: siteMeta?.description || "",
      images: siteMeta?.ogImage ? [siteMeta?.ogImage] : [],
    },
  };
}

export default async function Dealers() {
  const dealers = await getContentful<Dealer>("dealer");

  return (
    <>
      <HeroSection
        id="1E9SW3NLqp3jXPpUMVMyaP"
        align="center"
        backgroundClassName="bg-light-gray "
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
      <CTASection id="FeRHHCOGT7v3sxUdVaF2R" />
    </>
  );
}
