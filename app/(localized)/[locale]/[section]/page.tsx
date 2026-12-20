import { notFound } from "next/navigation";
import { siteSections, getSectionBySlug, getSectionSlug } from "../../../audience-paths";
import { AudienceLanding } from "../../../components/AudienceLanding";
import { GuideLibrary } from "../../../components/GuideLibrary";
import { TennisGuide } from "../../../components/TennisGuide";
import { isGuideId } from "../../../tennis-guides";
import { isLocalizedLocale } from "../../../i18n";
import { buildPageMetadata } from "../../../seo";

type Props = { params: Promise<{ locale: string; section: string }> };

export function generateStaticParams({ params }: { params: { locale: string } }) {
  const { locale } = params;
  if (!isLocalizedLocale(locale)) return [];
  return siteSections.map((section) => ({ section: getSectionSlug(locale, section) }));
}

export const dynamicParams = false;

async function resolveRoute(params: Props["params"]) {
  const { locale, section } = await params;
  if (!isLocalizedLocale(locale)) notFound();
  const page = getSectionBySlug(locale, section);
  if (!page) notFound();
  return { locale, page };
}

export async function generateMetadata({ params }: Props) {
  const { locale, page } = await resolveRoute(params);
  return buildPageMetadata(locale, page);
}

export default async function LocalizedAudiencePage({ params }: Props) {
  const { locale, page } = await resolveRoute(params);
  if (page === "guides") return <GuideLibrary locale={locale} />;
  return isGuideId(page)
    ? <TennisGuide locale={locale} guide={page} />
    : <AudienceLanding locale={locale} audience={page} />;
}
