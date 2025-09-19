// components/ModelCard.tsx
import ProductCard from "@/components/ui/ProductCard";
import { Model } from "@/lib/contentful/types/Model";

type ModelCardProps = {
  model: Model;
};

export default function ModelCard({ model }: ModelCardProps) {
  return (
    <ProductCard
      title={model.modelName}
      href={`/shop/models/${model.slug}`}
      imageUrl={model.images[0]}
      cta={"See Pricing"}
      subtitle={model.shortDescription}
    />
  );
}
