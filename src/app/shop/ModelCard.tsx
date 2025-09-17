// components/ModelCard.tsx
import ProductCard from "@/components/ui/ProductCard";
import { MergedModel } from "@/lib/shedsuite/getModels";
import { devLog } from "@/lib/utils/utils";

type ModelCardProps = {
  model: MergedModel;
};

export default function ModelCard({ model }: ModelCardProps) {
  const { shedSuiteModel, contentfulModel } = model;

  devLog(contentfulModel.shortDescription);

  return (
    <ProductCard
      title={shedSuiteModel.name}
      href={`/shop/models/${shedSuiteModel.id}`}
      imageUrl={contentfulModel?.modelImageUrls[0]}
      cta={"See Pricing"}
      subtitle={contentfulModel.shortDescription}
    />
  );
}
