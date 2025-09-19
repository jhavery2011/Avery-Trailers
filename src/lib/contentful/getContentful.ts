import { fetchContentType } from "./fetch";
import { EntrySkeletonTypeWithId } from "./genericTypes";
import { normalizeEntry } from "./normalizer";

interface GetContentfulOptions<T = unknown> {
  id?: string;
  transforms?: Record<string, (e: EntrySkeletonTypeWithId) => T>;
  query?: Record<string, unknown>;
}

export async function getContentful<T>(
  contentType: string,
  options: GetContentfulOptions<T> = {}
): Promise<T[]> {
  const { id, transforms = {}, query = {} } = options;

  const rawEntries = await fetchContentType<EntrySkeletonTypeWithId>(
    contentType,
    query
  )();
  if (!rawEntries?.length) return [];

  // Map of all entries for link resolution
  const allEntries: Record<string, EntrySkeletonTypeWithId> = {};
  rawEntries.forEach((e) => (allEntries[e.sys.id] = e));

  if (id) {
    const entry = allEntries[id];
    if (!entry) return [];
    return [normalizeEntry<T>(entry, allEntries, transforms)];
  }

  return rawEntries.map((e) => normalizeEntry<T>(e, allEntries, transforms));
}

export async function getSingleContentful<T>(
  contentType: string,
  id?: string
): Promise<T | null> {
  const entries = await getContentful<T>(contentType, { id });
  return entries[0] ?? null;
}
