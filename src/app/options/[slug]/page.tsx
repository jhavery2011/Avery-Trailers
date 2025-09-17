import CTASection from "@/components/sections/cta/CTASection";
import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import ImageCarousel from "@/components/ui/ImageCarousel/ImageCarousel";
import { getOptionsPageBySlug } from "@/lib/contentful/getOptionsPages";
import { notFound } from "next/navigation";
import OptionBlock from "../OptionBlock";
import { getSiteMetadata } from "@/lib/contentful/getMetadata";
import { buildMetadata } from "@/lib/utils/metadata";

interface PageParams {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageParams) {
  const siteMeta = await getSiteMetadata();
  const { slug } = await params;

  const optionsPage = await getOptionsPageBySlug(slug);

  if (!optionsPage) {
    return buildMetadata({
      title: siteMeta.metaTitle,
      description: siteMeta.metaDescription || "",
      ogImage: siteMeta.ogImageUrl,
    });
  }
  const title = optionsPage.title
    ? `${optionsPage.title} | Avery Buildings & Barns`
    : "Avery Buildings & Barns";

  // Prefer the first shortDescription from its options, otherwise fallback
  const description =
    optionsPage.options?.[0]?.shortDescription ||
    siteMeta.metaDescription ||
    "";

  // Prefer hero image, then first option image, then site-wide fallback
  const ogImage =
    optionsPage.heroImageUrl ||
    optionsPage.imageUrls?.[0] ||
    optionsPage.options?.[0]?.images?.[0] ||
    siteMeta.ogImageUrl;

  return buildMetadata({ title, description, ogImage });
}

export default async function OptionsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const optionsPage = await getOptionsPageBySlug(slug); // Get the correct page

  if (!optionsPage) notFound();

  const { title, heroImageUrl, imageUrls, youtubeVideoUrls, options } =
    optionsPage;
  return (
    <>
      {/* Hero Section */}
      <Hero
        title={<span className="underline-accent">{title}</span>}
        align="center"
        backgroundClassName="bg-light-gray"
        backgroundImageUrl={heroImageUrl}
        theme="light"
        variant="title"
        textCard={false}
        blendOverlay={true}
      />

      <Container>
        {/* Images Gallery */}
        <div className="w-full flex justify-center">
          <div className="w-full max-w-3xl">
            <ImageCarousel images={imageUrls} videos={youtubeVideoUrls} />
          </div>
        </div>

        {/* Divider */}
        <div className="border-y-1 border-main-blue/30 p-8 mt-24 mb-16">
          <h2 className="text-2xl md:text-5xl text-center">The Options</h2>
        </div>

        {/* Options Section */}
        {options.length > 0 && (
          <div className="space-y-16">
            {options.map((optionEntry, i) => (
              <OptionBlock
                key={optionEntry.title} // assuming each option entry has sys.id
                option={optionEntry}
                reverse={i % 2 === 1} // alternates sides for Z-pattern
              />
            ))}
          </div>
        )}
      </Container>
      <CTASection />
    </>
  );
}
