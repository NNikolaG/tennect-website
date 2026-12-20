import { TennisGuide } from "../../components/TennisGuide";
import { buildPageMetadata } from "../../seo";

export const metadata = buildPageMetadata("en", "startTennis");

export default function StartTennisPage() {
  return <TennisGuide locale="en" guide="startTennis" />;
}
