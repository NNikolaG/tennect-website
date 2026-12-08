import { notFound } from "next/navigation";
import { getContent, isLocalizedLocale, localizedLocales } from "../../i18n";
import { sharedMetadata, SiteDocument } from "../../site-document";

export const metadata = sharedMetadata;

export function generateStaticParams() {
  return localizedLocales.map((locale) => ({ locale }));
}

export const dynamicParams = false;

type LocalizedLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export default async function LocalizedLayout({
  children,
  params,
}: LocalizedLayoutProps) {
  const { locale } = await params;
  if (!isLocalizedLocale(locale)) notFound();

  return (
    <SiteDocument lang={getContent(locale).htmlLang}>
      {children}
    </SiteDocument>
  );
}
