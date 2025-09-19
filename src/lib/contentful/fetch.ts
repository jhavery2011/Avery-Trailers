import { unstable_cache } from "next/cache";
import client from "./client";

/**
 * Fetch entries from Contentful.
 * @param contentType Contentful content type ID
 * @param query Optional query parameters (include, limit, filters, etc.)
 * @returns Array of entries
 */

export async function _fetchContentType<T>(
  type: string,
  query: Record<string, unknown> = {}
): Promise<T[]> {
  const res = await client.getEntries({
    content_type: type,
    ...query,
  });
  const items = res.items as unknown as T[];

  return items;
}

export function fetchContentType<T>(
  type: string,
  query: Record<string, unknown> = {}
): () => Promise<T[]> {
  return unstable_cache(
    () => _fetchContentType<T>(type, query),
    [`contentful-${type}`, JSON.stringify(query)], // include query in cache key
    { tags: [`contentful-${type}`] } // for ISR revalidation
  );
}
