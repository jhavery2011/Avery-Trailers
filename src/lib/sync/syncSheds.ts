import { getCMASheds } from "../contentful/cma/getCMASheds";
import {
  archiveShedByShedId,
  createShed,
  unarchiveShedByShedId,
} from "../contentful/cma/syncHelpers";
import { getContentfulDealers } from "../contentful/getContentfulDealers";
import { getContentfulModels } from "../contentful/getContentfulModels";
import { getShedSuiteSheds } from "../shedsuite/shedsuite";
import { sleep } from "../utils/utils";

// Rate limiting ms amount -> 25 ms makes ~40 requests per second
const SLEEP_MS = 25;

export async function syncSheds() {
  const start = Date.now(); // For time tracking

  const [
    dealerShedsGroup,
    contentfulSheds,
    contentfulDealers,
    contentfulModels,
  ] = await Promise.all([
    getShedSuiteSheds(true),
    getCMASheds(),
    getContentfulDealers(),
    getContentfulModels(),
  ]);

  // Track results
  const results = {
    created: [] as number[],
    unarchived: [] as number[],
    archived: [] as number[],
    skippedDealers: [] as number[],
    skippedModels: [] as string[],
  };

  // Build maps for fast lookup
  const shedSuiteIds = new Set<number>();
  const shedIdToModelId = new Map<number, number>();
  for (const group of dealerShedsGroup) {
    for (const shed of group.sheds) {
      shedSuiteIds.add(shed.id); // track all ShedSuite shed IDs
      if (shed.modelId) shedIdToModelId.set(shed.id, shed.modelId);
    }
  }
  const contentfulDealersMap = new Map(
    contentfulDealers.map((d) => [d.dealerId, d])
  );
  const contentfulShedsMap = new Map(
    contentfulSheds.map((cs) => [cs.shedId, cs])
  );
  const contentfulModelIds = new Set(contentfulModels.map((m) => m?.modelId));

  // --- UPSERT ---
  for (const group of dealerShedsGroup) {
    for (const shed of group.sheds) {
      const dealerId = group.dealer.dealer_id;
      const dealerExists = contentfulDealersMap.has(dealerId);

      const modelValid = shed.modelId
        ? contentfulModelIds.has(shed.modelId)
        : false;

      console.log("Checking shed:", {
        shedId: shed.id,
        model: shed.model,
        modelId: shed.modelId,
        dealerId: dealerId,
        dealerExists,
        modelValid,
      });

      // Skip invalid dealer
      if (!dealerExists) {
        console.warn(
          `Skipping shed ${shed.id} due to no contentful dealer: ${dealerId}`
        );
        results.skippedDealers.push(dealerId);
        continue;
      }

      // Skip invalid model based on modelId
      if (!modelValid) {
        console.warn(
          `Skipping shed ${shed.id} due to no contentful model: ${shed.model}`
        );
        results.skippedModels.push(shed.model);
        continue;
      }

      const existing = contentfulShedsMap.get(shed.id);

      if (!existing) {
        // Case: ShedSuite exists, Contentful missing → create
        await createShed(shed);
        results.created.push(shed.id);
      } else if (existing.archived) {
        // Case: ShedSuite exists, Contentful archived → unarchive
        await unarchiveShedByShedId(existing.shedId);
        results.unarchived.push(existing.shedId);
      }
      await sleep(SLEEP_MS);
    }
  }

  // CLEANUP pass: archive sheds no longer in ShedSuite
  for (const entry of contentfulSheds) {
    const modelId = shedIdToModelId.get(entry.shedId);
    const modelValid = modelId ? contentfulModelIds.has(modelId) : false;

    if ((!shedSuiteIds.has(entry.shedId) || !modelValid) && !entry.archived) {
      await archiveShedByShedId(entry.shedId);
      results.archived.push(entry.shedId);
      await sleep(SLEEP_MS);
    }
  }

  const end = Date.now();
  const durationMs = end - start;

  const summary = {
    created: results.created.length,
    unarchived: results.unarchived.length,
    archived: results.archived.length,
    skippedDealers: results.skippedDealers.length,
    skippedModels: results.skippedModels.length,
    start: new Date(start).toISOString(),
    end: new Date(end).toISOString(),
    durationMs,
  };

  // for logging
  console.log("syncSheds summary:", summary);

  return { ...results, summary };
}
