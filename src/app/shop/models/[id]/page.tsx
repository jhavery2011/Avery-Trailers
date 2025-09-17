import ContactForm from "@/app/contact/ContactForm";
import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import ImageCarousel from "@/components/ui/ImageCarousel/ImageCarousel";
import SmallCTA from "@/components/ui/SmallCTA";
import { getContentfulDiscount } from "@/lib/contentful/getDiscount";
import { getSiteMetadata } from "@/lib/contentful/getMetadata";
import { getMergedModels } from "@/lib/shedsuite/getModels";
import {
  filterShedsByModel,
  getFlattenedSheds,
} from "@/lib/shedsuite/getSheds";
import {
  getShedSuiteBuildingComponents,
  getShedSuiteBuildingModelVariations,
} from "@/lib/shedsuite/shedsuite";
import { FlattenedShed } from "@/lib/types/sheds";
import { buildMetadata } from "@/lib/utils/metadata";
import { ArrowRight, CircleCheckBig } from "lucide-react";
import { notFound } from "next/navigation";
import ShedCard from "../../ShedCard";
import PriceTable from "./PriceTable";
import Link from "next/link";

interface ModelPageParams {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ModelPageParams) {
  const siteMeta = await getSiteMetadata();
  const { id } = await params;

  const models = await getMergedModels();
  const model = models.find((m) => m.shedSuiteModel.id === Number(id));

  if (!model) {
    return buildMetadata({
      title: siteMeta.metaTitle,
      description: siteMeta.metaDescription || "",
      ogImage: siteMeta.ogImageUrl,
    });
  }

  const title = model.shedSuiteModel
    ? `${model.shedSuiteModel.name} | Avery Buildings & Barns`
    : "Avery Buildings & Barns";

  // Use the shortDescription if available, otherwise fallback
  const description =
    model.contentfulModel.shortDescription || siteMeta.metaDescription || "";

  // Use first model image if available, otherwise fallback to site-wide OG image
  const ogImage =
    model.contentfulModel.modelImageUrls?.[0] || siteMeta.ogImageUrl;

  return buildMetadata({ title, description, ogImage });
}

export default async function ModelPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const numericId = parseInt(id);
  const models = await getMergedModels();
  const model = models.find((m) => m.shedSuiteModel.id === numericId);

  if (!model) return notFound();

  // Now that the model is determined, fetch what is needed
  const [components, allVariations, allSheds, discount] = await Promise.all([
    getShedSuiteBuildingComponents(),
    getShedSuiteBuildingModelVariations(),
    getFlattenedSheds(),
    getContentfulDiscount(),
  ]);

  // Map the addons to the model's default_addons
  const addonDetails = model.shedSuiteModel.default_addons
    .map(({ addon_id }) => components.find((comp) => comp.id === addon_id))
    .filter(Boolean);

  // Filter sheds by this model
  const inStockSheds: FlattenedShed[] = filterShedsByModel(
    allSheds,
    model.shedSuiteModel.name
  );

  // Filter variations by parent_id and extract necessary fields
  const sortedVariations = allVariations
    .filter((variation) => variation.parent_id === model.shedSuiteModel.id)
    .filter((v) => v.width && v.length && v.price)
    .map((v) => ({
      width: v.width as number,
      length: v.length as number,
      price: v.price as number,
    }));

  // Sort variations by width ascending, then length ascending
  sortedVariations.sort((a, b) => {
    if (a.width !== b.width) return a.width - b.width;
    return a.length - b.length;
  });

  return (
    <>
      <Hero
        title={
          <span className="underline-accent">{model.shedSuiteModel.name}</span>
        }
        align="center"
        backgroundClassName="bg-light-blue"
        backgroundImageUrl={model.contentfulModel.modelImageUrls[0]}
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
              images={model.contentfulModel.modelImageUrls}
              alt="Model Images"
              videos={model.contentfulModel.modelYoutubeVideoUrls}
            />
          </div>

          {/* Right: Description Area */}
          <div className="flex flex-col md:w-1/2 space-y-8">
            {/* Description */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">Description</h2>
              <p className="text-dark-gray">
                {model.contentfulModel.fullDescription ||
                  "No description available."}
              </p>
            </div>

            {/* Features Section */}
            {model.contentfulModel.features?.length ? (
              <div>
                <ul className="flex flex-wrap gap-3">
                  {model.contentfulModel.features.map(
                    (feature: string, i: number) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 bg-light-blue/10 text-dark-gray px-3 py-2 rounded-full"
                      >
                        <CircleCheckBig className="w-4 h-4 text-main-blue" />
                        <span className="text-sm font-medium">{feature}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ) : null}

            {/* Options Area */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Included Add-ons */}
              {addonDetails.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">Included</h3>
                  <ul className="space-y-2">
                    {addonDetails.map((addon) => (
                      <li key={addon!.id} className="border p-4 rounded-md">
                        <div className="font-medium">{addon!.name}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Available Options */}
              {model.contentfulModel.options?.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4">Options</h3>
                  <ul className="space-y-2">
                    {model.contentfulModel.options.map((option, i) => (
                      <li key={i} className="border p-4 rounded-md">
                        <div className="font-medium">{option.optionTitle}</div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Options Page Link */}
              {model.contentfulModel.modelOptionsPageSlug && (
                <div className="w-full col-span-full">
                  <Link
                    href={`/options/${model.contentfulModel.modelOptionsPageSlug}`}
                    className="w-full flex items-center justify-center gap-2 border border-main-blue text-dark-gray px-6 py-4 rounded-lg font-semibold hover:border-main-blue-dark hover:text-main-blue transition"
                  >
                    <span>Explore All Options</span>
                    <ArrowRight className="w-5 h-5" />
                  </Link>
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

      {inStockSheds.length > 0 && (
        <section className="bg-white/50 pb-12 mb-12">
          <Container>
            <div className="pt-12">
              <h2 className="text-2xl md:text-4xl font-bold mb-10 text-center">
                Ready-To-Deliver {model.shedSuiteModel.name}s
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {inStockSheds.map((shed) => (
                  <ShedCard
                    key={shed.id}
                    shed={shed}
                    fallbackImageUrl={model.contentfulModel.modelImageUrls[0]}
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
