// Landing pages kept local-only while they are redesigned (December 2026).
//
// They render normally under `next dev`. In a production build (`next build`,
// then `next start`) Next.js always sets process.env.NODE_ENV to "production",
// so these pages answer 404 (via notFound() in each page) and are left out of
// /sitemap.xml and the HTML /sitemap page. No environment variable turns them
// on, so a deployment cannot enable them by accident.
//
// To publish one of them, remove its path from this list (and the notFound()
// guard from its page.tsx).
//
// Published so far (removed from this list and their guards removed):
//   /pgdm-colleges-in-delhi-ncr-for-bihar-students (December 2026)
//   /pgdm-colleges-in-delhi-ncr-for-madhya-pradesh-students (28 December 2026)
//   /pgdm-colleges-in-delhi-ncr-for-uttar-pradesh-students (29 December 2026)
//   /pgdm-colleges-in-delhi-ncr-for-haryana-students (31 December 2026)
//   /pgdm-colleges-in-delhi-ncr-for-west-bengal-students (31 December 2026)
//
// The list is empty: every state landing page is public.
export const LOCAL_ONLY_ROUTES: readonly string[] = [];

/** True only in local development (`next dev`). */
export function areLocalOnlyRoutesEnabled(): boolean {
  return process.env.NODE_ENV === "development";
}

/** False for a local-only route outside local development; true otherwise. */
export function isRoutePublic(path: string): boolean {
  return (
    areLocalOnlyRoutesEnabled() ||
    !(LOCAL_ONLY_ROUTES as readonly string[]).includes(path)
  );
}
