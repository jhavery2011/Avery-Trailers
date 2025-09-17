import { generateCacheTag } from "@/lib/contentful/getHeroContent";
import { devLog, sleep } from "@/lib/utils/utils";
import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";

const SECRET = process.env.CONTENTFUL_WEBHOOK_SECRET;

const revalidateMap: Record<string, { tags: string | string[] }> = {
  homepageStatsSection: { tags: "stats" },
  statItem: { tags: "stats" },
  hero: { tags: "homepageHero" },
  faq: { tags: "faqs" },
  testimonial: { tags: "testimonials" },
  globalBanner: { tags: "global-banner" },
  address: { tags: "contentful-contact" },
  contactUs: { tags: "contentful-contact" },
  model: { tags: "contentful-models" },
  modelList: { tags: "contentful-models" },
  discount: { tags: "contentful-discount" },
  dealer: { tags: "contentful-dealers" },
  shed: { tags: "contentful-sheds" },
  deliveryPage: { tags: "contentful-delivery-page" },
  rentToOwnPage: { tags: "contentful-rto-page" },
  seoMetadata: { tags: "contentful-metadata" },
  aboutPage: { tags: "contentful-about-page" },
  footer: { tags: "contentful-footer" },
  optionsPage: { tags: ["contentful-options-pages", "contentful-models"] },
  optionsPageOptions: { tags: "contentful-options-pages" },
  modelOption: { tags: "contentful-models" },
};

// helper to log & push messages
function logMessage(messages: string[], msg: string) {
  messages.push(msg);
  devLog(msg);
}

export async function POST(req: NextRequest) {
  // Auth
  const incomingSecret = req.headers.get("x-webhook-secret");
  if (!SECRET || incomingSecret !== SECRET) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  // Initiate messages array
  const messages: string[] = [];

  try {
    const body = await req.json();
    devLog("Contentful webhook payload:", JSON.stringify(body, null, 2));

    const contentType = body?.sys?.contentType?.sys?.id;
    if (!contentType) {
      logMessage(messages, "No contentType found in webhook payload");
      return NextResponse.json({ revalidated: false, messages });
    }

    logMessage(messages, `Content type discovered as: ${contentType}`);

    let didRevalidate = false;

    // Handle hero entries dynamically
    if (contentType === "heroContent") {
      const heroTitleField = body?.fields?.entryTitle;

      // Extract the value for the 'en-US' locale (or first available locale)
      const heroTitle =
        heroTitleField && typeof heroTitleField === "object"
          ? heroTitleField["en-US"] || Object.values(heroTitleField)[0]
          : undefined;

      if (typeof heroTitle === "string") {
        const cacheTag = generateCacheTag(heroTitle);
        logMessage(
          messages,
          `Hero content detected. Tag to revalidate: ${cacheTag}`
        );

        revalidateTag(cacheTag);
        logMessage(
          messages,
          `Revalidated tag: ${cacheTag} (due to hero entry: ${heroTitle})`
        );
        didRevalidate = true;
      } else {
        logMessage(
          messages,
          `Hero entryTitle not found or not a string, no revalidation performed.`
        );
      }
    } else {
      const action = revalidateMap[contentType];
      logMessage(
        messages,
        `Lookup in revalidateMap: ${contentType} => ${
          action ? JSON.stringify(action) : "no match"
        }`
      );

      if (action?.tags) {
        const tags = Array.isArray(action.tags) ? action.tags : [action.tags];
        for (const tag of tags) {
          logMessage(messages, `About to revalidate tag: ${tag}`);

          await sleep(500);
          revalidateTag(tag);
          logMessage(
            messages,
            `Revalidated tag: ${tag} (contentType: ${contentType})`
          );
          didRevalidate = true;
        }
      }

      if (!action && contentType !== "heroContent") {
        logMessage(
          messages,
          `No revalidation performed for contentType=${contentType}`
        );
      }
    }

    return NextResponse.json({ revalidated: didRevalidate, messages });
  } catch (err) {
    console.error("Error handling webhook", err);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
