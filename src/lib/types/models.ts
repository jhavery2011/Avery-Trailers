// Shared addon format
type Addon = {
  quantity: number;
  addon_id: number;
};

// Model, Category, and Variation share base fields
type BaseItem = {
  type: "category" | "model" | "variation";
  id: number;
  name: string;
  price: number | null;
  width: number | null;
  length: number | null;
  parent_id: number | null;
  default_addons: Addon[];
  company_id: number;
  updated_at: string;
};

export type Category = BaseItem & {
  type: "category";
};

export type Model = BaseItem & {
  type: "model";
};

export type Variation = BaseItem & {
  type: "variation";
};

// Union type for all possible entries
type ModelDataEntry = Category | Model | Variation;

// Entire dataset
export type ModelDataType = ModelDataEntry[];
