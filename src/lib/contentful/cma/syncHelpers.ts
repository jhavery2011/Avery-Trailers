import { Shed } from "../../types/sheds";
import managementClient from "./managementClient";

// Updated type with vinName
export type ShedWithVin = Shed & {
  vinName: string;
};

// Create a shed
export async function createShed(data: ShedWithVin) {
  const draftEntry = await managementClient.entry.create(
    { contentTypeId: "shed" }, // params
    {
      fields: {
        shedTitle: { "en-US": data.vinName },
        shedId: { "en-US": data.id },
      },
    } // rawData
  );

  // Publish immediately
  const publishedEntry = await managementClient.entry.publish(
    { entryId: draftEntry.sys.id },
    draftEntry
  );

  return publishedEntry;
}

// Archive a shed
export async function archiveShedByShedId(shedId: number) {
  // Fetch the current entry first
  const res = await managementClient.entry.getMany({
    query: {
      content_type: "shed",
      "fields.shedId": shedId,
      limit: 1,
    },
  });

  if (!res.items.length)
    throw new Error(`No contentful entry found for shedId ${shedId}`);

  const entry = res.items[0];

  // Check if archived already
  if (entry.sys.archivedAt) {
    console.log(`Shed ${shedId} is already archived`);
    return entry;
  }

  // Unpublish if published
  if (entry.sys.publishedVersion) {
    await managementClient.entry.unpublish({ entryId: entry.sys.id }, entry);
  }

  const archivedEntry = await managementClient.entry.archive({
    entryId: entry.sys.id,
  });

  return archivedEntry;
}

// Unarchive a shed
export async function unarchiveShedByShedId(shedId: number) {
  const res = await managementClient.entry.getMany({
    query: {
      content_type: "shed",
      "fields.shedId": shedId,
      limit: 1,
    },
  });

  if (!res.items.length)
    throw new Error(`No Contentful entry found for shedId ${shedId}`);

  const entry = res.items[0];

  if (!entry.sys.archivedAt) {
    console.log(`Shed ${shedId} is not archived.`);
    return entry;
  }

  const unarchivedEntry = await managementClient.entry.unarchive({
    entryId: entry.sys.id,
  });

  // Publish if unpublished
  if (!entry.sys.publishedVersion) {
    await managementClient.entry.publish({ entryId: entry.sys.id }, entry);
  }

  return unarchivedEntry;
}
