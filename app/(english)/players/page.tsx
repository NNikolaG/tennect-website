import { AudienceLanding } from "../../components/AudienceLanding";
import { buildPageMetadata } from "../../seo";

export const metadata = buildPageMetadata("en", "players");

export default function PlayersPage() {
  return <AudienceLanding locale="en" audience="players" />;
}
