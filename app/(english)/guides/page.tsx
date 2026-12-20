import { GuideLibrary } from "../../components/GuideLibrary";
import { buildPageMetadata } from "../../seo";

export const metadata = buildPageMetadata("en", "guides");

export default function GuidesPage() {
  return <GuideLibrary locale="en" />;
}
