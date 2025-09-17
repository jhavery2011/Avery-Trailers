import CTASection from "@/components/sections/cta/CTASection";
import Hero from "@/components/sections/hero/Hero";
import LinkButton from "@/components/ui/Button/LinkButton";
import Container from "@/components/ui/Container";
import ImageCarousel from "@/components/ui/ImageCarousel/ImageCarousel";

import {
  DeliveryPageEntry,
  getContentfulDeliveryPage,
} from "@/lib/contentful/getDeliveryPage";
import { getSiteMetadata } from "@/lib/contentful/getMetadata";
import { richTextOptions } from "@/lib/utils/heroRichTextOptions";
import { buildMetadata } from "@/lib/utils/metadata";
import { renderRichText } from "@/lib/utils/utils";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const siteMeta = await getSiteMetadata(); // fetch site-wide defaults

  const title = "Delivery | Avery Buildings & Barns";

  const description = siteMeta.metaDescription || "";
  const ogImage = siteMeta.ogImageUrl;

  return buildMetadata({ title, description, ogImage });
}

export default async function DeliveryPage() {
  const page: DeliveryPageEntry | null = await getContentfulDeliveryPage();

  if (!page) return notFound();

  return (
    <>
      {/* Hero Section */}
      <Hero
        title={
          renderRichText(page?.heroTitle, richTextOptions) || (
            <span className="underline-accent">Delivery</span>
          )
        }
        align="center"
        backgroundClassName="bg-light-blue"
        backgroundImageUrl={
          page?.heroImage?.url || "/images/Garage-Building.jpg"
        }
        theme="light"
        variant="title"
        textCard={false}
        blendOverlay={true}
      />

      {/* Gallery + Description */}
      <section>
        <Container className="flex flex-col md:flex-row gap-8 -mt-12 mb-16">
          {/* Left: Image Carousel */}
          <div className="md:w-1/2 rounded-md overflow-hidden shadow-md max-h-fit">
            <ImageCarousel
              images={page.galleryImages.map((img) => img.url)}
              alt="Delivery Images"
              videos={page.youtubeVideoUrls}
            />
          </div>

          {/* Right: Text Description */}
          <div className="flex flex-col md:w-1/2 space-y-6">
            <h2 className="text-2xl font-semibold mb-4">{page.subtitle}</h2>
            {page.description && (
              <p className="text-dark-gray leading-relaxed">
                {page.description}
              </p>
            )}
            <div>
              <LinkButton
                theme="light"
                className="inline-block"
                href="/dealers"
              >
                See All Locations
              </LinkButton>
            </div>
          </div>
        </Container>
      </section>

      {/* Feature Section */}
      <section className="bg-white/50 py-16">
        <Container className="flex flex-col md:flex-row items-center gap-8">
          {/* Left: Text */}
          <div className="md:w-1/2 space-y-4 relative">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-semibold">{page.featureTitle}</h2>
            </div>

            {page.featureDescription && (
              // Use a div here so we don't nest <p> inside <p>
              <div className="text-dark-gray leading-relaxed">
                {page.featureDescription
                  .split(/\n\n+/) // split into paragraphs
                  .map((paragraph, i) => {
                    const match = paragraph.match(
                      /\[([^\]]+)\]\(tel:([^)]+)\)/
                    );
                    if (match) {
                      const [, text, phone] = match;
                      const parts = paragraph.split(match[0]);
                      return (
                        <p key={i} className="mb-4">
                          {parts[0]}
                          <a
                            href={`tel:${phone}`}
                            className="text-main-blue-dark hover:text-main-blue"
                          >
                            {text}
                          </a>
                          {parts[1]}
                        </p>
                      );
                    }
                    return (
                      <p key={i} className="mb-4">
                        {paragraph}
                      </p>
                    );
                  })}
              </div>
            )}
            {page.foundationLayerLogo && (
              <div className="text-right">
                <Image
                  src={page.foundationLayerLogo.url}
                  alt={
                    page.foundationLayerLogo.title || "Foundation Layer Logo"
                  }
                  width={256}
                  height={256}
                  className="h-40 w-auto shrink-0 inline-block"
                />
              </div>
            )}
          </div>

          {/* Right: Feature Images */}

          <ImageCarousel
            images={page.featureImages.map((img) => img.url)}
            alt="Gravel Pad Images"
          />
        </Container>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  );
}
