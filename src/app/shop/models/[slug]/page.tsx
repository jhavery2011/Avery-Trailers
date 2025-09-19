import ContactForm from "@/app/contact/ContactForm";
import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import ImageCarousel from "@/components/ui/ImageCarousel/ImageCarousel";
import SmallCTA from "@/components/ui/SmallCTA";
import {
  getContentful,
  getSingleContentful,
} from "@/lib/contentful/getContentful";
import { Discount } from "@/lib/contentful/types/Discount";
import { Model } from "@/lib/contentful/types/Model";
import { SeoMetadata } from "@/lib/contentful/types/SEOMetadata";
import { Trailer } from "@/lib/contentful/types/Trailer";
import { buildMetadata } from "@/lib/utils/metadata";
import { parseSizePrice } from "@/lib/utils/utils";
import { CircleCheckBig } from "lucide-react";
import { notFound } from "next/navigation";
import TrailerCard from "../../TrailerCard";
import PriceTable from "./PriceTable";

interface ModelPageParams {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ModelPageParams) {
  const siteMeta = await getSingleContentful<SeoMetadata>("seoMetadata");
  const { slug } = await params;

  const models = await getContentful<Model>("model");
  const model = models.find((m) => m.slug === slug);

  if (!model) {
    return buildMetadata({
      title: siteMeta?.title || "Avery Trailers",
      description: siteMeta?.description || "",
      ogImage: siteMeta?.ogImage,
    });
  }

  const title = model.modelName
    ? `${model.modelName} | Avery Trailers`
    : "Avery Trailers";

  // Use the shortDescription if available, otherwise fallback
  const description = model.shortDescription || siteMeta?.description || "";

  // Use first model image if available, otherwise fallback to site-wide OG image
  const ogImage = model.images[0] || siteMeta?.ogImage;

  return buildMetadata({ title, description, ogImage });
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Grab all models
  const models = await getContentful<Model>("model");
  const model = models.find((m) => m.slug === slug);

  if (!model) return notFound();

  // Fetch trailers and discount
  const [allTrailers, discount] = await Promise.all([
    getContentful<Trailer>("trailer"),
    getSingleContentful<Discount>("discount"),
  ]);

  // Filter trailers by this model
  const inStockTrailers = allTrailers.filter(
    (trailer) => trailer.model?.slug === model.slug
  );

  // Parse sizesPrices from the model into structured variations
  const parsedVariations = model.sizesPrices
    .map((sp) => {
      const parsed = parseSizePrice(sp);
      if (!parsed) return null;

      const { length, width, option, price } = parsed;
      if (!length || !width || !price) return null;

      return { length, width, option, price };
    })
    .filter(Boolean) as {
    length: number;
    width: number;
    option?: string;
    price: number;
  }[];

  // Sort variations by width → length → option (if needed)
  const sortedVariations = parsedVariations.sort((a, b) => {
    if (a.width !== b.width) return a.width - b.width;
    if (a.length !== b.length) return a.length - b.length;
    if (a.option && b.option) return a.option.localeCompare(b.option);
    return 0;
  });

  return (
    <>
      <Hero
        title={<span className="underline-accent">{model.modelName}</span>}
        align="center"
        backgroundClassName="bg-light-blue"
        background={model.images[0]}
        theme="light"
        variant="title"
        textCard={false}
        blendOverlay={true}
      />

      <section>
        <Container className="flex flex-col md:flex-row gap-8 -mt-12 mb-28">
          {/* Left: Pictures */}
          <div className=" md:w-1/2 rounded-md overflow-hidden shadow-md max-h-fit">
            <ImageCarousel
              images={model.images}
              alt="Model Images"
              videos={model.youtubeVideoUrls}
            />
          </div>

          {/* Right: Description Area */}
          <div className="flex flex-col md:w-1/2 space-y-8">
            {/* Description */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">Description</h2>
              <p className="text-dark-gray">
                {model.fullDescription || "No description available."}
              </p>
            </div>

            {/* Features Section */}
            {model.features?.length ? (
              <div>
                <ul className="flex flex-wrap gap-3">
                  {model.features.map((feature: string, i: number) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 bg-light-blue/10 text-dark-gray px-3 py-2 rounded-full"
                    >
                      <CircleCheckBig className="w-4 h-4 text-accent-heavy-yellow" />
                      <span className="text-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Options Area */}
            <div className="grid md:grid-cols-2 gap-6">
              {model.options.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">Options</h3>
                  <ul className="space-y-2">
                    {model.options.map((option) => (
                      <li key={option.title} className="border p-4 rounded-md">
                        <div className="font-medium">{option.title}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <SmallCTA
        title="Ready to get started?"
        subtitle="We are here to answer any questions."
      />

      <section>
        <Container className="mb-24 mt-8">
          {/* Pricing Table */}
          <PriceTable variations={sortedVariations} />
        </Container>
      </section>

      {inStockTrailers.length > 0 && (
        <section className="bg-white/50 pb-12 mb-12">
          <Container>
            <div className="pt-12">
              <h2 className="text-2xl md:text-4xl font-bold mb-10 text-center">
                Ready-To-Deliver {model.modelName}s
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {inStockTrailers.map((trailer) => (
                  <TrailerCard
                    key={trailer.vinNumber}
                    trailer={trailer}
                    fallbackImageUrl={model.images[0]}
                    discount={discount}
                  />
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}
      <ContactForm
        title="Send us a message"
        className="pb-8 mb-12 bg-none shadow-none rounded-none max-w-5xl"
      />
    </>
  );
}
