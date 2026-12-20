// Use the referring origin for GA4 session attribution, never its search
// query, path or credentials. Page and destination URLs keep their public path.
function httpUrl(value: string, originOnly = false) {
  if (!value) return "";
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    return originOnly ? url.origin : url.origin + url.pathname;
  } catch {
    return "";
  }
}

export function analyticsPage(
  locale: string,
  page: DOMStringMap | undefined,
  canonical: string,
  referrer: string,
) {
  const location = httpUrl(canonical);
  if (!page?.analyticsPage || !page.analyticsAudience || !location) return null;
  return {
    locale,
    site_page: page.analyticsPage,
    content_group: page.analyticsAudience,
    page_location: location,
    page_referrer: httpUrl(referrer, true),
  };
}

export function analyticsClick(
  page: NonNullable<ReturnType<typeof analyticsPage>>,
  data: DOMStringMap,
  href?: string,
) {
  const parameters: Record<string, string> = { ...page };
  if (data.analyticsContentType) parameters.content_type = data.analyticsContentType;
  if (data.analyticsContentId) parameters.content_id = data.analyticsContentId;
  if (data.analyticsPlacement) parameters.placement = data.analyticsPlacement;
  if (data.analyticsStore) parameters.store = data.analyticsStore;
  const destination = href && httpUrl(href);
  if (destination) parameters.link_url = destination;
  return parameters;
}
