import { TennisGuide } from "../../components/TennisGuide";
import { buildPageMetadata } from "../../seo";

export const metadata = buildPageMetadata("en", "findPartner");

export default function FindTennisPartnerPage() {
  return <TennisGuide locale="en" guide="findPartner" />;
}
