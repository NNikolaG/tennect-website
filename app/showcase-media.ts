export const heroImageProps = { loading: "eager", fetchPriority: "high" } as const;

export function phoneScreen(image: string) {
  return { image, width: 630, height: 1370, presentation: "phone" } as const;
}

export function searchScreen(tab: "players" | "coaches" | "courts") {
  return phoneScreen(`/media/tennect-${tab}-search-v2.webp`);
}

export const playerAvailabilityScreen = phoneScreen("/media/tennect-gallery-availability-ios.webp");
