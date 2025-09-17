import { getCMASheds } from "../contentful/cma/getCMASheds";
import managementClient from "../contentful/cma/managementClient";
import { getShedSuiteSheds } from "../shedsuite/shedsuite";
import { sleep } from "../utils/utils";

export async function updateAllVinNames() {
  const [cmaSheds, dealerGroups] = await Promise.all([
    getCMASheds(),
    getShedSuiteSheds(),
  ]);
  const SLEEP_MS = 25;

  // flatten dealerGroups.sheds into one array
  const shedSuiteSheds = dealerGroups.flatMap((group) => group.sheds);

  for (const cmaShed of cmaSheds) {
    const match = shedSuiteSheds.find((ssShed) => ssShed.id === cmaShed.shedId);

    if (!match) {
      console.warn(`No shedsuite match for cma shed id=${cmaShed.shedId}`);
      continue;
    }

    // Compute vinName
    const vinLast4 = match.serial_number?.slice(-4) ?? "";
    const vinName = `#${vinLast4} - ${match.title || match.model}`;

    // check if update needed
    const current = cmaShed.shedTitle;
    if (current === vinName) {
      console.log(`Already correct for shed ${match.id}`);
      continue;
    }

    console.log(`Updating shed ${match.id} -> ${vinName}`);

    // update Contentful entry
    const entry = await managementClient.entry.get({ entryId: cmaShed.id });
    entry.fields.shedTitle = { "en-US": vinName };
    const updated = await managementClient.entry.update(
      { entryId: entry.sys.id },
      entry
    );
    await managementClient.entry.publish({ entryId: updated.sys.id }, updated);
    await sleep(SLEEP_MS);

    // break; // temporary limit to 1 iteration for testing
  }

  console.log(`Finished updating vinName for all sheds!`);
}

updateAllVinNames().catch(console.error);
