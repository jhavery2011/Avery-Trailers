import ContactForm from "@/app/contact/ContactForm";
import Hero from "@/components/sections/hero/Hero";
import LinkButton from "@/components/ui/Button/LinkButton";
import Container from "@/components/ui/Container";
import ImageCarousel from "@/components/ui/ImageCarousel/ImageCarousel";
import SmallCTA from "@/components/ui/SmallCTA";
import {
  getContentful,
  getSingleContentful,
} from "@/lib/contentful/getContentful";
import { Dealer } from "@/lib/contentful/types/Dealer";
import { SeoMetadata } from "@/lib/contentful/types/SEOMetadata";
import { buildMetadata } from "@/lib/utils/metadata";
import { formatPhoneNumber } from "@/lib/utils/utils";
import { Mail, MapPin, PhoneCall } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";

interface DealerPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: DealerPageProps): Promise<Metadata> {
  const { slug } = await params;

  // Fetch dealers
  const dealers = await getContentful<Dealer>("dealer");
  const thisDealer = dealers.find((d) => d.slug === slug);
  if (!thisDealer) return notFound();

  // Site-wide defaults
  const siteMeta = await getSingleContentful<SeoMetadata>("seoMetadata");

  const title = thisDealer.dealerShortName
    ? `${thisDealer.dealerShortName} | Avery Buildings & Barns`
    : "Avery Buildings & Barns";

  const description = thisDealer.streetAddress
    ? `Visit ${thisDealer.dealerShortName} at ${thisDealer.streetAddress}${
        thisDealer.city ? `, ${thisDealer.city}` : ""
      }${thisDealer.state ? `, ${thisDealer.state}` : ""}`
    : siteMeta?.description || "";

  const ogImage = siteMeta?.ogImage;

  return buildMetadata({ title, description, ogImage });
}

export default async function DealerPage({ params }: DealerPageProps) {
  // Get the id from the params
  const { slug } = await params;

  // Fetch merged dealer data (ShedSuite + Contentful)
  const dealers = await getContentful<Dealer>("dealer");

  // Find this dealer, 404 if not found
  const thisDealer = dealers.find((d) => d.slug === slug);
  if (!thisDealer) return notFound();

  return (
    <>
      {/* Hero Section */}
      <Hero
        title={
          <span className="underline-accent">{thisDealer.dealerName}</span>
        }
        align="center"
        backgroundClassName="bg-light-blue"
        background={thisDealer.heroBackground}
        theme="light"
        variant="title"
        textCard={false}
        blendOverlay
      />

      {/* Main Section */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-12 gap-8 -mt-12 mb-12">
          {/* Left: Video / Logo */}
          {(thisDealer.youtubeVideoUrls ?? []).length > 0 ? (
            <div className="lg:col-span-6 rounded-md overflow-hidden shadow-md h-fit relative">
              <ImageCarousel videos={thisDealer.youtubeVideoUrls} />
            </div>
          ) : (
            thisDealer.heroBackground && (
              <div className="hidden lg:block lg:col-span-6 rounded-md overflow-hidden shadow-md h-[25rem] relative">
                <Image
                  src={thisDealer.heroBackground}
                  alt={thisDealer.dealerShortName as string}
                  fill
                  className="object-cover"
                />
              </div>
            )
          )}

          {/* Right: Info */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            {/* Description */}
            {thisDealer.description && (
              <div>
                <h2 className="text-2xl font-semibold mb-2">
                  About This Dealer
                </h2>
                <div className="text-dark-gray">
                  <ReactMarkdown>{thisDealer.description}</ReactMarkdown>
                </div>
              </div>
            )}

            {/* Contact + Profile Pic */}
            <div className="flex flex-col-reverse sm:flex-row items-start gap-4">
              <div className="flex-1">
                <h2 className="text-2xl font-semibold mb-2">Contact Info</h2>
                <ul className="space-y-2 text-dark-gray">
                  {thisDealer.phoneNumber && (
                    <li>
                      <a
                        href={`tel:${formatPhoneNumber(
                          thisDealer.phoneNumber,
                          "link"
                        )}`}
                        className="flex gap-3 items-start hover:text-main-blue w-fit"
                      >
                        <PhoneCall className="h-5 w-5 flex-shrink-0" />
                        <span className="flex gap-2">
                          <strong>Phone:</strong>
                          {formatPhoneNumber(thisDealer.phoneNumber, "display")}
                        </span>
                      </a>
                    </li>
                  )}
                  {thisDealer.email && (
                    <li>
                      <a
                        href={`mailto:${thisDealer.email}`}
                        className="flex gap-3 items-start hover:text-main-blue w-fit"
                      >
                        <Mail className="h-5 w-5 flex-shrink-0" />
                        <span className="flex flex-wrap gap-2">
                          <strong>Email:</strong>
                          <span>{thisDealer.email}</span>
                        </span>
                      </a>
                    </li>
                  )}
                  {thisDealer.streetAddress && (
                    <li>
                      <a
                        href={thisDealer.googleMapsLink}
                        className="flex gap-3 items-start hover:text-main-blue w-fit"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MapPin className="h-5 w-5 flex-shrink-0" />
                        <span className="flex flex-wrap gap-3">
                          <span>
                            <strong>Address:</strong> {thisDealer.streetAddress}
                          </span>
                          {(thisDealer.city || thisDealer.state) && (
                            <span>
                              {thisDealer.city}
                              {thisDealer.state ? `, ${thisDealer.state}` : ""}
                            </span>
                          )}
                        </span>
                      </a>
                    </li>
                  )}
                </ul>
              </div>

              {thisDealer.profilePic && (
                <div className="flex-shrink-0 mx-auto">
                  <Image
                    src={thisDealer.profilePic}
                    alt={`${thisDealer.dealerShortName} avatar`}
                    width={160}
                    height={160}
                    className="rounded-full object-cover h-40 w-40 border-2 border-light-blue shadow-md"
                  />
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* CTA Section */}
      <SmallCTA
        title={`Interested in products from ${thisDealer.dealerShortName}?`}
        subtitle="Contact us to learn more and get started today."
        defaultPhone={thisDealer.phoneNumber}
        secondaryCTA={
          <LinkButton
            href={`/shop/stock?dealer=${thisDealer.slug}`}
            theme="light"
            variant="secondary"
            className="flex-1 md:min-h-[80px] min-h-[64px] justify-center"
          >
            View Stock
          </LinkButton>
        }
      />

      {/* Contact Form */}
      <ContactForm
        title="Send a message to us"
        className="pb-8 mb-12 bg-none shadow-none rounded-none max-w-5xl "
        toEmail={thisDealer.email}
      />
    </>
  );
}
