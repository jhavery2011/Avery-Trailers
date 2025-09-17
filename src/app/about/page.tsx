import CTASection from "@/components/sections/cta/CTASection";
import Hero from "@/components/sections/hero/Hero";
import LinkButton from "@/components/ui/Button/LinkButton";
import Container from "@/components/ui/Container";
import SmallCTA from "@/components/ui/SmallCTA";
import {
  AboutPageEntry,
  getContentfulAboutPage,
} from "@/lib/contentful/getAboutPage";
import { getSiteMetadata } from "@/lib/contentful/getMetadata";
import { richTextOptions } from "@/lib/utils/heroRichTextOptions";
import { buildMetadata } from "@/lib/utils/metadata";
import { rtoRichTextOptions } from "@/lib/utils/rtoRichTextOptions";
import { renderRichText } from "@/lib/utils/utils";
import { CheckCircleIcon } from "lucide-react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export async function generateMetadata(): Promise<Metadata> {
  const siteMeta = await getSiteMetadata(); // site-wide defaults

  const title = "About | Avery Buildings & Barns";

  const description = siteMeta.metaDescription || "";
  const ogImage = siteMeta.ogImageUrl;

  return buildMetadata({ title, description, ogImage });
}

export default async function About() {
  const page: AboutPageEntry | null = await getContentfulAboutPage();

  if (!page)
    return <p className="p-16 mt-48 text-center">Content not available.</p>;

  return (
    <>
      {/* Hero Section */}
      <Hero
        title={
          page.heroTitle ? (
            renderRichText(page.heroTitle, richTextOptions)
          ) : (
            <span className="underline-accent">{page.title}</span>
          )
        }
        subtitle={page.heroSubtitle}
        align="center"
        backgroundClassName="bg-light-gray"
        backgroundImageUrl={page.heroImage}
        theme="light"
        variant="title"
        textCard={false}
        blendOverlay={true}
      />

      <Container>
        <section className="max-w-6xl mx-auto px-6 py-16 space-y-24 text-center -mt-18">
          {/* Our Story */}
          {page.storyTitle && page.storyContent && (
            <section className="mb-20">
              <h2 className="text-3xl font-semibold mb-6 text-gray-900 tracking-wide">
                {page.storyTitle}
              </h2>
              <div className="text-gray-700 leading-relaxed text-lg max-w-3xl mx-auto">
                {renderRichText(page.storyContent, rtoRichTextOptions)}
              </div>
            </section>
          )}

          <SmallCTA
            title="Want to learn more?"
            subtitle="Check out our options"
            primaryCTA={
              <LinkButton theme="light" href="/about/delivery" showHeroIcon>
                Delivery
              </LinkButton>
            }
            secondaryCTA={
              <LinkButton
                theme="light"
                variant="secondary"
                href="/about/rent-to-own"
              >
                Rent-to-Own
              </LinkButton>
            }
          />

          {/* Our Values */}
          {page.valuesTitle &&
            page.valuesList &&
            page.valuesList.length > 0 && (
              <section className="mb-20">
                <h2 className="text-3xl font-semibold mb-8 text-gray-900 tracking-wide">
                  {page.valuesTitle}
                </h2>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                  {page.valuesList.map((value, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-4 border p-6 rounded-md shadow-sm hover:shadow-md transition-shadow "
                    >
                      <CheckCircleIcon className="w-6 h-6 text-main-blue flex-shrink-0" />
                      <div className="font-medium text-gray-900">{value}</div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

          {/* Meet the Team */}
          {page.teamTitle &&
            page.teamMembers &&
            page.teamMembers.length > 0 && (
              <section className="mb-20">
                <h2 className="text-3xl font-semibold mb-10 text-gray-900 tracking-wide">
                  {page.teamTitle}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                  {page.teamMembers.map((member, i) => {
                    const initials = member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .toUpperCase();

                    const cardContent = (
                      <div
                        className={`border rounded-md p-6 flex flex-col items-center shadow-sm transition-all duration-200 ${
                          member.dealerId
                            ? "hover:border-main-blue cursor-pointer"
                            : ""
                        }`}
                      >
                        {member.photo.url ? (
                          <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full overflow-hidden mb-4 shadow-md">
                            <Image
                              src={member.photo.url}
                              alt={member.photo.title || member.name}
                              width={120}
                              height={120}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-main-blue flex items-center justify-center mb-4 text-3xl sm:text-4xl font-heading font-bold text-white">
                            {initials}
                          </div>
                        )}
                        <h3 className="text-xl font-medium text-gray-900 mb-1">
                          {member.name}
                        </h3>
                        <p className="text-gray-600 text-base">{member.role}</p>
                      </div>
                    );

                    // Conditionally wrap in Link if dealerId exists
                    return member.dealerId ? (
                      <Link key={i} href={`/dealers/${member.dealerId}`}>
                        {cardContent}
                      </Link>
                    ) : (
                      <div key={i}>{cardContent}</div>
                    );
                  })}
                </div>
              </section>
            )}
        </section>
      </Container>

      <CTASection />
    </>
  );
}
