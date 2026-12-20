import { TennisGuide } from "../../components/TennisGuide";
import { buildPageMetadata } from "../../seo";

export const metadata = buildPageMetadata("en", "coachSchedule");

export default function ManageTennisCoachingPage() {
  return <TennisGuide locale="en" guide="coachSchedule" />;
}
