import CTASection from "@/components/sections/cta/CTASection";
import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import { getSiteMetadata } from "@/lib/contentful/getMetadata";
import {
  getContentfulRtoPage,
  RtoPageEntry,
} from "@/lib/contentful/getRtoPage";
import { richTextOptions } from "@/lib/utils/heroRichTextOptions";
import { buildMetadata } from "@/lib/utils/metadata";
import { rtoRichTextOptions } from "@/lib/utils/rtoRichTextOptions";
import { renderRichText, toEmbedUrl } from "@/lib/utils/utils";
import { Metadata } from "next";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const siteMeta = await getSiteMetadata(); // fetch site-wide defaults

  const title = "Rent-to-Own | Avery Buildings & Barns";

  const description = siteMeta.metaDescription || "";
  const ogImage = siteMeta.ogImageUrl;

  return buildMetadata({ title, description, ogImage });
}

export default async function RentToOwnPage() {
  const page: RtoPageEntry | null = await getContentfulRtoPage();

  if (!page) {
    return notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <Hero
        title={
          renderRichText(page.heroTitle, richTextOptions) || (
            <span className="underline-accent">Rent To Own</span>
          )
        }
        subtitle={page.subtitle}
        align="center"
        backgroundClassName="bg-light-blue"
        backgroundImageUrl={page.heroImage}
        theme="light"
        variant="title"
        textCard={false}
        blendOverlay={true}
      />

      {/* Video + Description Section */}
      <section>
        <Container className="flex flex-col gap-8">
          {/* Video Embed */}
          <div className="relative aspect-video w-full md:w-3/4 mx-auto rounded-md overflow-hidden shadow-md mb-12">
            <iframe
              src={toEmbedUrl(page.youtubeVideoUrl)}
              title="Rent to Own Video"
              className="absolute top-0 left-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          {/* Description */}
          {page.description && (
            <div className="text-dark-gray leading-relaxed max-w-3xl mx-auto mb-32">
              {renderRichText(page.description, rtoRichTextOptions)}
            </div>
          )}
          {/* RTO Calculator Section */}
          {page.rtoCalculator && (
            <div className="mb-24">
              <iframe
                width="100%"
                height={700}
                src={page.rtoCalculator}
                allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
              ></iframe>
            </div>
          )}
        </Container>
      </section>

      {/* CTA Section */}
      <CTASection />
    </>
  );
}
