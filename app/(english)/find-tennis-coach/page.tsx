import { TennisGuide } from "../../components/TennisGuide";
import { buildPageMetadata } from "../../seo";

export const metadata = buildPageMetadata("en", "findCoach");

export default function FindTennisCoachPage() {
  return <TennisGuide locale="en" guide="findCoach" />;
}
