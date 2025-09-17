import "server-only";
import { BuildingComponent } from "../types/components";
import { Dealer } from "../types/dealers";
import { Model, Variation } from "../types/models";
import { DealerShedsGroup, DealerShedsGroupEnriched } from "../types/sheds";

const baseUrl = process.env.SHEDSUITE_BASE_URL;
const companyId = process.env.SHEDSUITE_COMPANY_ID;
const apiKey = process.env.SHEDSUITE_API_KEY;
const cacheSeconds = 180;

type BuildingModelsResponse = {
  items: Model[];
  total: number;
};

type BuildingModelVariationResponse = {
  items: Variation[];
  total: number;
};

// Fetch & Error Logic
async function fetchShedSuite<T>(
  path: string,
  name: string,
  options?: string,
  forceFresh = false
): Promise<T> {
  // Construct base URL
  const url = new URL(`${baseUrl}${path}`);

  // Parse & apply additional options (e.g. "limit=1000&type=model")
  if (options) {
    const params = new URLSearchParams(options);
    params.forEach((value, key) => url.searchParams.set(key, value));
  }

  // Always include apiKey
  url.searchParams.set("apiKey", apiKey ?? "");

  const res = await fetch(url.toString(), {
    next: { revalidate: forceFresh ? 0 : cacheSeconds },
  });

  if (!res.ok) {
    const errorBody = await res.text();
    console.error(
      `Failed to fetch ${name}. Status ${res.status}, Body: ${errorBody}`
    );
    throw new Error(`Failed to fetch ${name} from Shed Suite`);
  }

  return res.json();
}

// Fetching the Sheds
export async function getShedSuiteSheds(
  forceFresh = false
): Promise<DealerShedsGroupEnriched[]> {
  const sheds = await fetchShedSuite<DealerShedsGroup[]>(
    `/companies/${companyId}/sheds`,
    "Sheds",
    undefined,
    forceFresh
  );
  const models = await getShedSuiteBuildingModels(forceFresh);

  // Create a map for a quick model name -> id lookup
  const modelMap = new Map(models.map((m) => [m.name.trim(), m.id]));

  // Append the modelId to each shed
  return sheds.map((group) => ({
    ...group,
    sheds: group.sheds.map((shed) => {
      // Compute vinName from the last 4 characters of serial_number
      const vinLast4 = shed.serial_number ? shed.serial_number.slice(-4) : "";
      const vinName = `#${vinLast4} - ${shed.title}`;

      return {
        ...shed,
        modelId: modelMap.get(shed.model.trim()),
        vinName,
      };
    }),
  }));
}

// Fetching the Dealers
export async function getShedSuiteDealers(
  forceFresh = false
): Promise<Dealer[]> {
  return fetchShedSuite(
    `/companies/${companyId}/dealers`,
    "Dealers",
    undefined,
    forceFresh
  );
}

// Fetching the Building Models
export async function getShedSuiteBuildingModels(
  forceFresh = false
): Promise<Model[]> {
  const { items } = await fetchShedSuite<BuildingModelsResponse>(
    `/v3/companies/${companyId}/building-models`,
    "Building Models",
    "type=model&limit=1000",
    forceFresh
  );
  return items;
}

// Get Model by ID
export async function getModelById(id: string, forceFresh = false) {
  const numId = Number(id);
  if (isNaN(numId)) return undefined;

  const models = await getShedSuiteBuildingModels(forceFresh);
  return models.find((m) => m.id === numId);
}

// Fetching the Building Model Variations
export async function getShedSuiteBuildingModelVariations(
  forceFresh = false
): Promise<Variation[]> {
  const allItems: Variation[] = [];
  const limit = 1000;
  let skip = 0;
  let total = Infinity;

  while (allItems.length < total) {
    const query = `type=variation&limit=${limit}&skip=${skip}`;
    const { items, total: fetchedTotal } =
      await fetchShedSuite<BuildingModelVariationResponse>(
        `/v3/companies/${companyId}/building-models`,
        `Building Model Variations (skip ${skip})`,
        query,
        forceFresh
      );

    allItems.push(...items);
    total = fetchedTotal;
    skip += limit;

    if (items.length === 0) break;
  }

  return allItems;
}

// Fetching the Building Components
export async function getShedSuiteBuildingComponents(
  forceFresh = false
): Promise<BuildingComponent[]> {
  const allItems: BuildingComponent[] = [];
  const limit = 1000; // or whatever the API allows
  let skip = 0;
  let total = Infinity;

  while (allItems.length < total) {
    const query = `limit=${limit}&skip=${skip}`;
    const { items, total: fetchedTotal } = await fetchShedSuite<{
      items: BuildingComponent[];
      total: number;
    }>(
      `/v3/companies/${companyId}/building-components`,
      `Building Components (skip ${skip})`,
      query,
      forceFresh
    );

    allItems.push(...items);
    total = fetchedTotal;
    skip += limit;

    if (items.length === 0) break;
  }

  return allItems;
}
