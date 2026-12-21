import { coachCaptures } from "./coach-evidence";

export const heroImageProps = { loading: "eager", fetchPriority: "high" } as const;

export function phoneScreen(image: string, width = 630, height = 1370) {
  return { image, width, height, presentation: "phone" } as const;
}

export function searchScreen(tab: "players" | "coaches" | "courts") {
  return phoneScreen(`/media/tennect-${tab}-search-v2.webp`);
}

export const playerAvailabilityScreen = phoneScreen("/media/tennect-gallery-availability-ios.webp");
export const coachProfileScreen = phoneScreen("/media/tennect-coach-profile-v2.webp");

function publicScreen(id: "public-overview" | "public-details" | "public-slots") {
  return phoneScreen(coachCaptures[id], 756, 1644);
}

export const coachAsPlayer = {
  overview: publicScreen("public-overview"),
  details: publicScreen("public-details"),
  slots: publicScreen("public-slots"),
};
