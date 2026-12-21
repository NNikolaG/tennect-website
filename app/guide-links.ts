import { getPagePath } from "./audience-paths";
import type { Locale } from "./i18n";
import type { GuideId } from "./tennis-guides";

export function guideLinkProps(locale: Locale, id: GuideId, placement: string) {
  return {
    href: getPagePath(locale, id),
    "data-guide-link": id,
    "data-analytics-event": "select_content",
    "data-analytics-content-type": "guide",
    "data-analytics-content-id": id,
    "data-analytics-placement": placement,
  };
}
