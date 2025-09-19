import { Dealer } from "./Dealer";
import { Model, ModelOption } from "./Model";

export interface Trailer {
  title: string;
  vinNumber: number;
  description: string;
  images: string[];
  youtubeVideoUrls: string[];
  options: ModelOption[];
  dealer: Dealer;
  model: Model;
  sizePrice: string;
}
