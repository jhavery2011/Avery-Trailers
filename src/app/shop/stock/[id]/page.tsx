import ContactForm from "@/app/contact/ContactForm";
import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import ImageCarousel from "@/components/ui/ImageCarousel/ImageCarousel";
import SmallCTA from "@/components/ui/SmallCTA";
import { getContentfulDiscount } from "@/lib/contentful/getDiscount";
import { getSiteMetadata } from "@/lib/contentful/getMetadata";
import { getDealers } from "@/lib/shedsuite/getDealers";
import { getFlattenedSheds } from "@/lib/shedsuite/getSheds";
import { buildMetadata } from "@/lib/utils/metadata";
import { getRealPrice } from "@/lib/utils/utils";
import { notFound } from "next/navigation";
import ShedAvailability from "./ShedAvailability";

interface StockPageParams {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: StockPageParams) {
  const siteMeta = await getSiteMetadata();
  const { id } = await params;

  const sheds = await getFlattenedSheds();
  const shed = sheds.find((s) => s.id === Number(id));

  // Fallback to site-wide metadata if stock item not found
  if (!shed) {
    return buildMetadata({
      title: "Avery Buildings & Barns",
      description: siteMeta.metaDescription || "",
      ogImage: siteMeta.ogImageUrl,
    });
  }

  const title = `${shed.title} | Avery Buildings & Barns`;
  const description = siteMeta.metaDescription;
  const ogImage = shed.images_urls[0] || siteMeta.ogImageUrl;

  return buildMetadata({ title, description, ogImage });
}

export default async function StockPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [sheds, discount, dealers] = await Promise.all([
    getFlattenedSheds(),
    getContentfulDiscount(),
    getDealers(),
  ]);

  const thisShed = sheds.find((shed) => shed.id === Number(id));

  const realPrice =
    discount?.discountActive && thisShed
      ? getRealPrice(thisShed?.cash_price, discount.discountPercentage)
      : null;

  if (!thisShed) {
    notFound();
  }

  return (
    <>
      {/* Hero Section */}
      <Hero
        title={
          <>
            #{thisShed.serial_number.slice(-4)}{" "}
            <span className="underline-accent">
              {thisShed.title || thisShed.model}
            </span>
          </>
        }
        align="center"
        backgroundClassName="bg-light-blue"
        backgroundImageUrl={thisShed.images_urls?.[0]}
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
            {thisShed.images_urls?.length > 0 ? (
              <ImageCarousel
                images={thisShed.images_urls}
                alt={thisShed.title}
                videos={thisShed.youtubeVideoUrls}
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
                    {discount.discountPercentage}%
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
                      ${Math.ceil(thisShed.cash_price).toLocaleString()}
                      <span className="text-gray-500 text-sm">+tax</span>
                    </span>
                  </>
                ) : (
                  <span>
                    ${Math.ceil(thisShed.cash_price).toLocaleString()}+tax
                  </span>
                )}
              </li>

              {thisShed.min_rto_price > 0 && (
                <li>
                  <strong>Rent-To-Own:</strong> Starting at $
                  {thisShed.min_rto_price.toLocaleString()}+tax / month for{" "}
                  {thisShed.max_rto_terms} months
                </li>
              )}
            </ul>

            {/* Description */}
            {thisShed.description && (
              <div>
                <h2 className="text-2xl font-semibold mb-4">Description</h2>
                <p className="text-dark-gray">
                  {thisShed.description.replace(/<\/?[^>]+(>|$)/g, "") ||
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
                    <strong>Size:</strong> {thisShed.width}&apos; x{" "}
                    {thisShed.length}&apos;
                  </li>
                  <li>
                    <strong>Condition:</strong> {thisShed.condition}
                  </li>
                  {!thisShed.siding_color.includes("N/A") && (
                    <li>
                      <strong>Siding:</strong> {thisShed.siding_material} (
                      {thisShed.siding_color})
                    </li>
                  )}
                  {!thisShed.trim_color.includes("N/A") && (
                    <li>
                      <strong>Trim:</strong> {thisShed.trim_material} (
                      {thisShed.trim_color})
                    </li>
                  )}
                  {!thisShed.roofing_color.includes("N/A") && (
                    <li>
                      <strong>Roof:</strong> {thisShed.roofing_material} (
                      {thisShed.roofing_color})
                    </li>
                  )}
                  {thisShed.pending_sale && (
                    <li className="text-red-600 font-semibold">Pending Sale</li>
                  )}
                </ul>
              </div>

              {/* Right: Included Model Options / Add-ons */}
              {thisShed.addons && thisShed.addons.length > 0 && (
                <div>
                  <h3 className="text-xl font-semibold mb-4 mt-4 md:mt-0">
                    Included Add-ons
                  </h3>
                  <ul className="space-y-2">
                    {thisShed.addons.map((addon) => {
                      const fields = addon.fields as {
                        optionTitle: string;
                        optionDescription: string;
                      };
                      return (
                        <li
                          key={addon.sys.id}
                          className="border p-4 rounded-md"
                        >
                          <div className="font-medium">
                            {fields.optionTitle}
                          </div>
                          {fields.optionDescription && (
                            <p className="text-dark-gray text-sm mt-1">
                              {fields.optionDescription}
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
            <ShedAvailability shedDealer={thisShed.dealer} dealers={dealers} />
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <SmallCTA
        title={`Interested in this ${thisShed.title}?`}
        subtitle="Contact us to learn more and secure it today."
        defaultPhone={thisShed.dealer.phone}
      />

      {/* Contact Form */}
      <ContactForm
        title="Send us a message about this item"
        className="pb-8 mb-12 bg-none shadow-none rounded-none max-w-5xl"
        toEmail={thisShed.dealer.email}
      />
    </>
  );
}
