import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";
import { withoutScripts } from "./html.mjs";

export function registerAnalyticsTests(htmlFor) {
  test("attributes clicks to stable page and audience IDs even outside the guide article", async () => {
    for (const [path, page, audience] of [
      ["/", "home", "home"],
      ["/sr/treninzi", "training", "training"],
      ["/ru/igroki", "players", "players"],
      ["/sr/treneri", "coaches", "coaches"],
      ["/guides", "guides", "guides"],
      ["/sr/vodici", "guides", "guides"],
      ["/ru/rukovodstva", "guides", "guides"],
      ["/start-tennis-as-an-adult", "startTennis", "training"],
      ["/find-tennis-partner", "findPartner", "players"],
      ["/sr/pronadji-teniskog-trenera", "findCoach", "training"],
      ["/ru/zapis-na-pervuyu-trenirovku", "firstLesson", "training"],
      ["/manage-tennis-coaching", "coachSchedule", "coaches"],
    ]) {
      const html = withoutScripts(await htmlFor(path));
      assert.equal((html.match(/data-analytics-page=/g) ?? []).length, 1, path);
      assert.ok(html.includes(`data-analytics-page="${page}"`), path);
      assert.ok(html.includes(`data-analytics-audience="${audience}"`), path);
      for (const [tag, id] of html.matchAll(/<a [^>]*data-guide-link="([^"]+)"[^>]*>/g)) {
        assert.match(tag, /data-analytics-event="select_content"/);
        assert.match(tag, /data-analytics-content-type="guide"/);
        assert.ok(tag.includes(`data-analytics-content-id="${id}"`), path);
      }
    }
  });

  test("retains GA4 source attribution without transmitting URL credentials or search terms", async () => {
    const source = await readFile(new URL("../app/analytics.ts", import.meta.url), "utf8");
    const js = ts.transpile(source, { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 });
    const { analyticsPage, analyticsClick } = await import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`);
    const data = { analyticsPage: "firstLesson", analyticsAudience: "training" };
    const page = analyticsPage("ru", data, "https://example.org/ru/guide?q=private#fragment", "https://www.google.com/search?q=private");
    assert.deepEqual(page, {
      locale: "ru", site_page: "firstLesson", content_group: "training",
      page_location: "https://example.org/ru/guide", page_referrer: "https://www.google.com",
    });
    const link = { analyticsStore: "smart_link", analyticsPlacement: "header", analyticsUserId: "private" };
    const click = analyticsClick(page, link, "https://user:secret@appy.to/5roq3?private#fragment");
    assert.deepEqual(click, { ...page, placement: "header", store: "smart_link", link_url: "https://appy.to/5roq3" });
    assert.equal(analyticsPage("en", undefined, page.page_location, ""), null);
    assert.equal(analyticsPage("sr", data, "not a url", ""), null);
    assert.equal(analyticsPage("ru", data, page.page_location, "file:///private").page_referrer, "");
    assert.deepEqual(analyticsClick(page, {}, "mailto:private@example.org"), page);
  });
}
