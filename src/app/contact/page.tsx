import Hero from "@/components/sections/hero/Hero";
import Container from "@/components/ui/Container";
import { getContentfulContact } from "@/lib/contentful/getContentfulContact";
import { getDealers } from "@/lib/shedsuite/getDealers";
import { richTextOptions } from "@/lib/utils/heroRichTextOptions";
import { renderRichText } from "@/lib/utils/utils";
import DealersClient from "../dealers/DealersClient";
import ContactPageClient from "./ContactPageClient";
import { Metadata } from "next";
import { getSiteMetadata } from "@/lib/contentful/getMetadata";
import { buildMetadata } from "@/lib/utils/metadata";
import { notFound } from "next/navigation";

export async function generateMetadata(): Promise<Metadata> {
  const siteMeta = await getSiteMetadata(); // site-wide defaults

  const title = "Contact | Avery Buildings & Barns";

  const description = siteMeta.metaDescription || "";
  const ogImage = siteMeta.ogImageUrl;

  return buildMetadata({ title, description, ogImage });
}

export default async function ContactPage() {
  const [contactData, dealers] = await Promise.all([
    getContentfulContact(),
    getDealers(),
  ]);

  if (!contactData || !dealers) return notFound();

  const { title, subtitle, heroImageUrl } = contactData;

  return (
    <main className="space-y-32 ">
      <Hero
        title={renderRichText(title, richTextOptions)}
        subtitle={subtitle}
        align="center"
        backgroundClassName="bg-light-gray"
        backgroundImageUrl={heroImageUrl}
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
