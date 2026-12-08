import { AudienceLanding } from "../../components/AudienceLanding";
import { buildPageMetadata } from "../../seo";

export const metadata = buildPageMetadata("en", "coaches");

export default function CoachesPage() {
  return <AudienceLanding locale="en" audience="coaches" />;
}
