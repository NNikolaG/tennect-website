import { notFound } from "next/navigation";
import { audiences, getAudienceBySlug, getAudienceSlug } from "../../../audience-paths";
import { AudienceLanding } from "../../../components/AudienceLanding";
import { isLocalizedLocale } from "../../../i18n";
import { buildPageMetadata } from "../../../seo";

type Props = { params: Promise<{ locale: string; section: string }> };

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const { locale } = params;
  if (!isLocalizedLocale(locale)) return [];
  return audiences.map((audience) => ({ section: getAudienceSlug(locale, audience) }));
}

export const dynamicParams = false;

async function resolveRoute(params: Props["params"]) {
  const { locale, section } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  const audience = getAudienceBySlug(locale, section);
  if (!audience) notFound();
  return { locale, audience };
}

export async function generateMetadata({ params }: Props) {
  const { locale, audience } = await resolveRoute(params);
  return buildPageMetadata(locale, audience);
}

export default async function LocalizedAudiencePage({ params }: Props) {
  const { locale, audience } = await resolveRoute(params);
  return <AudienceLanding locale={locale} audience={audience} />;
}
