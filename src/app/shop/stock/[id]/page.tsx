import ContactForm from "@/app/contact/ContactForm";
import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import ImageCarousel from "@/components/ui/ImageCarousel/ImageCarousel";
import SmallCTA from "@/components/ui/SmallCTA";
import {
  getContentful,
  getSingleContentful,
} from "@/lib/contentful/getContentful";
import { Dealer } from "@/lib/contentful/types/Dealer";
import { Discount } from "@/lib/contentful/types/Discount";
import { SeoMetadata } from "@/lib/contentful/types/SEOMetadata";
import { Trailer } from "@/lib/contentful/types/Trailer";
import { buildMetadata } from "@/lib/utils/metadata";
import { getRealPrice, parseSizePrice } from "@/lib/utils/utils";
import { notFound } from "next/navigation";
import TrailerAvailability from "./TrailerAvailability";

interface StockPageParams {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: StockPageParams) {
  const siteMeta = await getSingleContentful<SeoMetadata>("seoMetadata");
  const { id } = await params;

  const trailers = await getContentful<Trailer>("trailer");
  const trailer = trailers.find((t) => t.vinNumber === Number(id));

  // Fallback to site-wide metadata if stock item not found
  if (!trailer) {
    return buildMetadata({
      title: "Avery Trailers",
      description: siteMeta?.description || "",
      ogImage: siteMeta?.ogImage,
    });
  }

  const title = `${trailer.title} | Avery Trailers`;
  const description = siteMeta?.description;
  const ogImage = trailer.images[0] || siteMeta?.ogImage;

  return buildMetadata({ title, description, ogImage });
}

export default async function StockPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [trailers, dealers, discount] = await Promise.all([
    getContentful<Trailer>("trailer"),
    getContentful<Dealer>("dealer"),
    getSingleContentful<Discount>("discount"),
  ]);

  const thisTrailer = trailers.find(
    (trailer) => trailer.vinNumber === Number(id)
  );

  console.log("This trailer:", thisTrailer);
  console.log("This trailer's dealer:", thisTrailer?.dealer);

  const { length, width, option, price } =
    parseSizePrice(thisTrailer?.sizePrice) || {};

  if (price === undefined) {
    throw new Error(`Trailer ${thisTrailer?.title} has invalid sizePrice`);
  }

  const realPrice =
    discount?.discountActive && thisTrailer
      ? getRealPrice(price, discount.discountPercent)
      : null;

  if (!thisTrailer) {
    notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <Hero
        title={
          <>
            #{thisTrailer.vinNumber}{" "}
            <span className="underline-accent">
              {thisTrailer.title}
              {option && ` ${option}`}
            </span>
          </>
        }
        align="center"
        backgroundClassName="bg-light-blue"
        background={thisTrailer.images?.[0]}
        theme="light"
        variant="title"
        textCard={false}
        blendOverlay
      />

      {/* Main Section */}
      <section>
        <Container className="flex flex-col md:flex-row gap-8 -mt-12 mb-12">
          {/* Left: Pictures */}
          <div className="md:w-1/2 rounded-md overflow-hidden shadow-md max-h-fit">
            {thisTrailer.images?.length > 0 ? (
              <ImageCarousel
                images={thisTrailer.images}
                alt={thisTrailer.title}
                videos={thisTrailer.youtubeVideoUrls}
              />
            ) : (
              <div className="bg-gray-100 flex items-center justify-center h-64 rounded-md">
                <p>No Images Available</p>
              </div>
            )}
          </div>

          {/* Right: Info */}
          <div className="flex flex-col md:w-1/2 space-y-8">
            {/* Pricing */}
            <div className="relative mb-4">
              <h3 className="text-2xl font-semibold w-fit">Pricing</h3>

              {discount?.discountActive && (
                <span className="bg-accent-heavy-yellow text-black font-heading font-semibold px-3 py-1 rounded-full text-sm inline-flex flex-col items-center justify-center leading-tight shadow-md absolute right-5 -top-3 rotate-10">
                  <span className="text-lg font-extrabold">
                    {discount.discountPercent}%
                  </span>
                  <span className="text-[0.65rem] uppercase">off!</span>
                </span>
              )}
            </div>

            <ul className="space-y-2 text-dark-gray">
              <li className="flex items-center gap-2">
                <strong>Cash Price:</strong>
                {realPrice ? (
                  <>
                    <span className="line-through decoration-dark-gray text-gray-400">
                      ${realPrice.toLocaleString()}
                    </span>
                    <span className="text-green-600 font-semibold">
                      ${Math.ceil(price).toLocaleString()}
                      <span className="text-gray-500 text-sm">+tax</span>
                    </span>
                  </>
                ) : (
                  <span>${Math.ceil(price).toLocaleString()}+tax</span>
                )}
              </li>

              {/* {thisTrailer.min_rto_price > 0 && (
                <li>
                  <strong>Rent-To-Own:</strong> Starting at $
                  {thisTrailer.min_rto_price.toLocaleString()}+tax / month for{" "}
                  {thisTrailer.max_rto_terms} months
                </li>
              )} */}
            </ul>

            {/* Description */}
            {thisTrailer.description && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Description</h2>
                <p className="text-dark-gray">
                  {thisTrailer.description.replace(/<\/?[^>]+(>|$)/g, "") ||
                    "No description available."}
                </p>
              </div>
            )}

            {/* Details + Included Add-ons grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
              {/* Left: Details */}
              <div>
                <h3 className="text-2xl font-semibold mb-4">Details</h3>
                <ul className="space-y-2 text-dark-gray">
                  <li>
                    <strong>Size:</strong> {width}&apos; x {length}&apos;
                    {option ? ` ${option}` : ""}
                  </li>
                  <li>
                    <strong>Condition:</strong> New
                  </li>
                </ul>
              </div>

              {/* Right: Included Model Options / Add-ons */}
              {thisTrailer.options && thisTrailer.options.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 mt-4 md:mt-0">
                    Included Add-ons
                  </h3>
                  <ul className="space-y-2">
                    {thisTrailer.options.map((option) => {
                      return (
                        <li
                          key={option.title}
                          className="border p-4 rounded-md"
                        >
                          <div className="font-medium">{option.title}</div>
                          {option.description && (
                            <p className="text-dark-gray text-sm mt-1">
                              {option.description}
                            </p>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {/* Availability */}
            <TrailerAvailability
              trailerDealer={thisTrailer.dealer}
              dealers={dealers}
            />
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <SmallCTA
        title={`Interested in this ${thisTrailer.title}?`}
        subtitle="Contact us to learn more and secure it today."
        defaultPhone={thisTrailer.dealer.phoneNumber}
      />

      {/* Contact Form */}
      <ContactForm
        title="Send us a message about this item"
        className="pb-8 mb-12 bg-none shadow-none rounded-none max-w-5xl"
        toEmail={thisTrailer.dealer.email}
      />
    </>
  );
}
