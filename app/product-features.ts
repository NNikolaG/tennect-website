export type ProductFeatureStatus = "live" | "beta" | "planned";

export const productFeatureRegistry = {
  playerDiscovery: { status: "live" },
  courtDiscovery: { status: "live" },
  matchOrganization: { status: "live" },
  liveScoring: { status: "live" },
  rankings: { status: "live" },
  news: { status: "live" },
  coaches: { status: "live" },
  tournaments: { status: "planned" },
  courtBooking: { status: "planned" },
} as const satisfies Record<string, { status: ProductFeatureStatus }>;

export type ProductFeatureId = keyof typeof productFeatureRegistry;

export type LiveProductFeatureId = {
  [Id in ProductFeatureId]: (typeof productFeatureRegistry)[Id]["status"] extends "live"
    ? Id
    : never;
}[ProductFeatureId];

export function getSeoFeatureList(
  translations: Record<LiveProductFeatureId, string>,
) {
  return (Object.keys(productFeatureRegistry) as ProductFeatureId[])
    .filter((id): id is LiveProductFeatureId => {
      return productFeatureRegistry[id].status === "live";
    })
    .map((id) => translations[id]);
}
