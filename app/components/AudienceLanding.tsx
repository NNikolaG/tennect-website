import type { Audience } from "../audience-paths";
import type { Locale } from "../i18n";
import { audienceContent } from "../i18n/audience-content";
import { AudienceHero } from "./AudienceHero";
import { CoachGuide } from "./CoachGuide";
import { GuideCards } from "./GuideCards";
import { FeatureShowcase } from "./FeatureShowcase";
import { FinalDownload } from "./FinalDownload";
import { Questions } from "./Questions";
import { SiteChrome } from "./SiteChrome";

export function AudienceLanding({ locale, audience }: { locale: Locale; audience: Audience }) {
  const { pages } = audienceContent[locale];

  return (
    <SiteChrome locale={locale} page={audience}>
      <AudienceHero locale={locale} page={audience} />
      {audience === "coaches" ? <CoachGuide locale={locale} /> : (
        <>
          <FeatureShowcase locale={locale} audience={audience} />
          <GuideCards locale={locale} audience={audience} />
        </>
      )}
      <Questions locale={locale} page={audience} />
      <FinalDownload locale={locale} copy={pages[audience].cta} />
    </SiteChrome>
  );
}
