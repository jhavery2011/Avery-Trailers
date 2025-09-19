import { getContentful } from "@/lib/contentful/getContentful";
import { Feature } from "@/lib/contentful/types/Feature";
import FeatureBlock from "./FeatureBlock";

export default async function FeaturesSection() {
  const features = await getContentful<Feature>("feature");

  if (!features?.length) return null;

  return (
    <div className="mb-48">
      {features.map((feature, index) => {
        const { eyebrow, title, description, bulletPoints, image } = feature;

        return (
          <FeatureBlock
            key={feature.title}
            eyebrow={eyebrow}
            title={title ?? ""}
            subtitle={description}
            bullets={bulletPoints}
            image={image} // image is already a URL
            imageAlt={title ?? "Feature Image"}
            reverse={index % 2 !== 0}
          />
        );
      })}
    </div>
  );
}
