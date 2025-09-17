import client from "@/lib/contentful/client";
import { Asset } from "contentful";
import FeatureBlock from "./FeatureBlock";

export const revalidate = false;

type Feature = {
  sys: { id: string };
  fields: {
    eyebrow: string;
    title?: string;
    description?: string;
    bulletPoints: string[];
    image: {
      sys: {
        id: string;
        linkType: "Asset";
        type: "Link";
      };
    };
  };
};

export default async function FeaturesSection() {
  const res = await client.getEntries({ content_type: "homepageFeature" });

  const features = res.items as unknown as Feature[];
  const assets = res.includes?.Asset as Asset[] | undefined;

  return (
    <div className="mb-48">
      {features.map((feature, index) => {
        const { eyebrow, title, description, bulletPoints, image } =
          feature.fields;
        const imageAsset = assets?.find((a) => a.sys.id === image?.sys?.id);
        const imageUrl = imageAsset?.fields?.file?.url
          ? `https:${imageAsset.fields.file.url}`
          : "";
        const imageAlt =
          imageAsset?.fields?.title ?? feature.fields.title ?? "Feature Image";

        return (
          <FeatureBlock
            key={feature.sys.id}
            eyebrow={eyebrow as string}
            title={(title as string) ?? ""}
            subtitle={description as string}
            bullets={bulletPoints}
            image={imageUrl}
            imageAlt={imageAlt as string}
            reverse={index % 2 !== 0}
          />
        );
      })}
    </div>
  );
}
