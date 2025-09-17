export type Dealer = {
  dealer_id: number;
  name: string;
  city?: string;
  state?: string;
  zip?: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  email?: string;
  logo_url?: string;
  avatar_url?: string;
  website_url?: string;
  builder_url?: string;
};

export type MergedDealer = Dealer & {
  contentfulName?: string;
  streetAddress?: string;
  googleMapsLink?: string;
  description?: string;
  youtubeVideoUrls?: string[];
  heroBackground?: string;
  profilePic?: string;
};
