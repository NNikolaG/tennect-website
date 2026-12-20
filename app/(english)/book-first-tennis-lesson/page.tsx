import { TennisGuide } from "../../components/TennisGuide";
import { buildPageMetadata } from "../../seo";

export const metadata = buildPageMetadata("en", "firstLesson");

export default function FirstTennisLessonPage() {
  return <TennisGuide locale="en" guide="firstLesson" />;
}
