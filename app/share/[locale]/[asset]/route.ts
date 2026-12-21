import { siteSections, type SitePage } from "../../../audience-paths";
import { isLocale, locales } from "../../../i18n";
import { renderShareCard } from "../../ShareCard";

export const dynamic = "force-static";
export const dynamicParams = false;

const pages: SitePage[] = ["home", ...siteSections];

export function generateStaticParams() {
  return locales.flatMap(locale => pages.map(page => ({ locale, asset: page + ".png" })));
}

export async function GET(_request: Request, context: RouteContext<"/share/[locale]/[asset]">) {
  const { locale, asset } = await context.params;
  const page = pages.find(id => id + ".png" === asset);
  if (!page || !isLocale(locale)) return new Response(null, { status: 404 });
  return renderShareCard(locale, page);
}
