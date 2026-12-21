import { AudienceLanding } from "../../components/AudienceLanding";
import { buildPageMetadata } from "../../seo";

export const metadata = buildPageMetadata("en", "training");

export default function LessonsPage() {
  return <AudienceLanding locale="en" audience="training" />;
}
