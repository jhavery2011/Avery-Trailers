export interface ModelList {
  title: string;
  models: Model[];
}

export interface Model {
  modelName: string;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  youtubeVideoUrls: string[];
  features: string[];
  sizesPrices: string[];
  options: ModelOption[];
  slug: string;
}

export interface ModelOption {
  title: string;
  description: string;
  price: number;
}
