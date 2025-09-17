export type BuildingComponentType =
  | "addon"
  | "addon-category"
  | "siding"
  | "siding-color"
  | "roof"
  | "roof-color";

export interface BuildingComponent {
  type: BuildingComponentType;
  id: number;
  name: string;
  price?: number | null; // only for addon
  price_per_square_foot?: number | null; // only for addon
  price_percent_of_base?: number | null; // only for addon
  price_percent_of_cost?: number | null; // only for addon
  company_id: number;
  parent_id?: number | null;
}
