import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from "payload";

const rebuildUrl = `${
  process.env.REVALIDATE_URL ??
  `${process.env.NEXT_PUBLIC_SERVER_URL ?? "http://localhost:3000"}/api/revalidate`
}`;
const secret = process.env.REVALIDATE_SECRET ?? process.env.PAYLOAD_SECRET ?? "";

/**
 * Ask the running Next.js server to invalidate the cached CMS snapshot.
 *
 * The webhook must run as a separate request: calling `revalidateTag` inline
 * deadlocks the admin save, because the hook still holds the update
 * transaction while Next tries to regenerate pages from the same database.
 *
 * It is also deferred: `afterChange` runs inside that transaction, so an
 * immediate rebuild would regenerate pages from uncommitted (stale) rows and
 * cache them for the full cache life. The short delay lets the commit land.
 */
const rebuild = (source: string) => {
  if (!secret) {
    console.warn("[cms] rebuild skipped: no revalidate secret configured");
    return;
  }

  setTimeout(() => {
    fetch(rebuildUrl, {
      method: "POST",
      headers: { "x-revalidate-secret": secret },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    })
      .then((response) => {
        console.log(`[cms] rebuild after ${source}: ${response.status}`);
      })
      .catch((error) => {
        console.warn(`[cms] rebuild after ${source} failed:`, error);
      });
  }, 1500);
};

export const revalidateAfterChange: CollectionAfterChangeHook = ({ collection, doc }) => {
  rebuild(`${collection.slug}#${doc.id}`);
  return doc;
};

export const revalidateAfterDelete: CollectionAfterDeleteHook = ({ collection, id }) => {
  rebuild(`${collection.slug}#${id} deleted`);
};

export const revalidateGlobalAfterChange: GlobalAfterChangeHook = ({ global }) => {
  rebuild(`${global.slug} global`);
  return global;
};
