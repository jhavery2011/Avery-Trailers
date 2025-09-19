import { EntrySkeletonTypeWithId } from "./genericTypes";

export type ContentfulLink = { sys: { type: "Link"; id: string } };
export type TransformMap<T = unknown> = Record<
  string,
  (entry: EntrySkeletonTypeWithId) => T
>;

/**
 * Normalize a Contentful entry:
 * - resolves all linked entries via `allEntries`
 * - transforms assets into URLs
 * - applies optional transforms
 */
export function normalizeEntry<T>(
  entry: EntrySkeletonTypeWithId,
  allEntries: Record<string, EntrySkeletonTypeWithId>,
  transforms: TransformMap<T>
): T {
  if (!entry.fields) return {} as T;

  const result = {} as T;

  for (const [key] of Object.entries(entry.fields)) {
    const value = entry.fields[key];

    if (Array.isArray(value)) {
      result[key as keyof T] = value
        .map((v) => resolveField(v, allEntries, transforms)) // returns unknown
        .filter((v): v is NonNullable<typeof v> => v !== null) as T[keyof T];
    } else {
      const resolved = resolveField(value, allEntries, transforms);
      if (resolved !== null) result[key as keyof T] = resolved as T[keyof T];
    }
  }

  return result;
}

function resolveField(
  value: unknown,
  allEntries: Record<string, EntrySkeletonTypeWithId>,
  transforms: TransformMap
): unknown {
  if (typeof value !== "object" || value === null) return value;

  const v = value as {
    sys?: { type: string; id?: string; contentType?: { sys: { id: string } } };
    fields?: unknown;
  };

  // Handle linked entries (Contentful "Link" or inline "Entry")
  if ((v.sys?.type === "Link" || v.sys?.type === "Entry") && v.sys.id) {
    const linked = allEntries[v.sys.id] ?? v; // fallback to inline entry
    const transformFn = linked.sys.contentType?.sys.id
      ? transforms[linked.sys.contentType.sys.id]
      : undefined;
    return transformFn
      ? transformFn(linked)
      : normalizeEntry(linked, allEntries, transforms);
  }

  // Asset
  if (v.sys?.type === "Asset") return resolveAssetUrl(v.fields);

  return value;
}

// Ugly monstrous resolveAssetUrl extracted. Put it down here in the corner somewhere
function resolveAssetUrl(fields: unknown): string | null {
  if (!fields || typeof fields !== "object") return null;
  const file = (fields as { file?: { url?: unknown } }).file;
  if (!file || typeof file !== "object") return null;
  const url = (file as { url?: unknown }).url;
  return typeof url === "string"
    ? url.startsWith("//")
      ? `https:${url}`
      : url
    : null;
}
