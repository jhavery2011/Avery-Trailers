import { Dealer, MergedDealer } from "@/lib/types/dealers";
import { Entry } from "contentful";

export type DealerShedsGroup = {
  dealer: Dealer;
  sheds: Shed[];
};

export type DealerShedsGroupEnriched = {
  dealer: Dealer;
  sheds: ShedWithModelAndVin[];
};

export type RtoTerm = {
  months_of_term: number;
  monthly_payment: number;
};

export type Shed = {
  id: number;
  serial_number: string;
  title: string;
  description: string;
  model: string;
  condition: string;
  pending_sale: boolean;
  width: number;
  length: number;
  cash_price: number;
  siding_material: string;
  siding_color: string;
  trim_material: string;
  trim_color: string;
  roofing_material: string;
  roofing_color: string;
  min_rto_price: number;
  max_rto_terms: number;
  rto_terms: RtoTerm[];
  ecom_url: string;
  ecom_root_url: string;
  ecom_dealer_url: string;
  images_urls: string[];
};

export type FlattenedShed = ShedWithModelAndVin & {
  dealer: MergedDealer;
  youtubeVideoUrls?: string[];
  addons?: Entry[];
};

// Extend the original Shed type to include modelId and vinName
export type ShedWithModelAndVin = Shed & {
  modelId?: number;
  vinName: string;
};
