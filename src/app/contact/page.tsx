import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import {
  getContentful,
  getSingleContentful,
} from "@/lib/contentful/getContentful";
import { ContactData } from "@/lib/contentful/types/ContactData";
import { Dealer } from "@/lib/contentful/types/Dealer";
import { SeoMetadata } from "@/lib/contentful/types/SEOMetadata";
import { buildMetadata } from "@/lib/utils/metadata";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import DealersClient from "../dealers/DealersClient";
import ContactPageClient from "./ContactPageClient";

export async function generateMetadata(): Promise<Metadata> {
  const siteMeta = await getSingleContentful<SeoMetadata>("seoMetadata"); // site-wide defaults

  const title = "Contact | Avery Buildings & Barns";

  const description = siteMeta?.description || "";
  const ogImage = siteMeta?.ogImage;

  return buildMetadata({ title, description, ogImage });
}

export default async function ContactPage() {
  const [contactData, dealers] = await Promise.all([
    getSingleContentful<ContactData>("contactUs"),
    getContentful<Dealer>("dealer"),
  ]);

  if (!contactData || !dealers) return notFound();

  return (
    <main className="space-y-32 ">
      <Hero
        id="1fjZUDZdQxsR7kN3uCDjH5"
        align="center"
        backgroundClassName="bg-light-gray"
        theme="light"
        variant="title"
        textCard={false}
        blendOverlay={true}
      />
      <ContactPageClient contactData={contactData} />
      <div className="bg-white/30 ">
        <Container className="pb-32">
          <h2 className="text-4xl font-semibold text-center mb-18 pt-24 ">
            All Dealer Locations
          </h2>
          <DealersClient dealers={dealers} />
        </Container>
      </div>
    </main>
  );
}
