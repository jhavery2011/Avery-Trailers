import { Document } from "@contentful/rich-text-types";
import { unstable_cache } from "next/cache";
import client from "./client";

// Type for the About page
export type AboutPageEntry = {
  title: string;
  heroTitle?: Document;
  heroSubtitle?: string;
  heroImage?: string;
  storyTitle?: string;
  storyContent?: Document;
  valuesTitle?: string;
  valuesList?: string[];
  teamTitle?: string;
  teamMembers?: AboutTeamMember[];
};

type RawTeamMember = {
  fields: {
    name?: string | null;
    role?: string | null;
    dealerId?: number | null;
    photo?: {
      fields: {
        file?: { url?: string };
        title?: string;
      };
    };
  };
  sys: { id: string };
};

// Type for a team member entry
export type AboutTeamMember = {
  name: string;
  role: string;
  photo: { url: string; title: string };
  dealerId?: number;
};

// Cached helper for About Page
async function _fetchContentfulAboutPage(): Promise<AboutPageEntry | null> {
  const res = await client.getEntries({
    content_type: "aboutPage",
    limit: 1,
    include: 2, // Include linked team member entries
  });

  if (!res.items.length) return null;

  const page = res.items[0] as any;

  // Resolve hero image URL
  const heroAsset = page.fields.heroImage;
  const heroImage = heroAsset?.fields?.file?.url
    ? `https:${heroAsset.fields.file.url}`
    : undefined;

  // Resolve team members
  const teamMembers: AboutTeamMember[] = [];
  if (Array.isArray(page.fields.teamMembers)) {
    page.fields.teamMembers.forEach((memberLink: any) => {
      // Use RawTeamMember type for safer typing
      const memberEntry = res.includes?.Entry?.find(
        (e: RawTeamMember) => e.sys.id === memberLink.sys.id
      );
      if (memberEntry) {
        const member = memberEntry as RawTeamMember; // cast here
        const photoAsset = member.fields.photo;
        teamMembers.push({
          name: member.fields.name ?? "",
          role: member.fields.role ?? "",
          photo: {
            url: photoAsset?.fields?.file?.url
              ? `https:${photoAsset.fields.file.url}`
              : "",
            title: photoAsset?.fields?.title ?? "",
          },
          dealerId: member.fields.dealerId as number,
        });
      }
    });
  }

  return {
    title: page.fields.title ?? "",
    heroTitle: page.fields.heroTitle,
    heroSubtitle: page.fields.heroSubtitle,
    heroImage,
    storyTitle: page.fields.storyTitle,
    storyContent: page.fields.storyContent,
    valuesTitle: page.fields.valuesTitle,
    valuesList: page.fields.valuesList || [],
    teamTitle: page.fields.teamTitle,
    teamMembers: teamMembers.length ? teamMembers : undefined,
  };
}

export const getContentfulAboutPage = unstable_cache(
  _fetchContentfulAboutPage,
  ["contentful-about-page"],
  { tags: ["contentful-about-page"] }
);
