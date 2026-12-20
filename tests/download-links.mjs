import assert from "node:assert/strict";

export function assertSmartDownloads(html, expectedCount) {
  const links = html.match(/<a\b[^>]*data-analytics-store="smart_link"[^>]*>/g) ?? [];
  assert.equal(links.length, expectedCount);
  for (const link of links) assert.ok(link.includes('href="https://appy.to/5roq3"'), link);
}
