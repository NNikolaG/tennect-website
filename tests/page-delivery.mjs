import assert from "node:assert/strict";
import test from "node:test";
import { withoutScripts } from "./html.mjs";

export function registerPageDeliveryTests({ htmlFor, render }) {
  test("uses a small optimized tab icon, keeping the original for Apple touch", async () => {
    const html = withoutScripts(await htmlFor("/"));
    const href = html.match(/<link rel="icon" href="([^"]+)"/)?.[1];
    assert.ok(href);
    const path = href.replaceAll("&amp;", "&");
    const icon = await render(path);
    assert.equal(icon.status, 200);
    assert.match(icon.headers.get("content-type"), /^image\//);
    assert.ok((await icon.arrayBuffer()).byteLength < 32 * 1024);
    assert.match(html, /rel="apple-touch-icon" href="\/media\/tennect-icon.png"/);
  });

  test("serves distinct search snippets and prioritizes only the first screen on each sitemap page", async () => {
    const sitemap = await (await render("/sitemap.xml")).text();
    const titles = new Set();
    const descriptions = new Set();
    const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)];
    assert.ok(urls.length > 0);
    for (const [, url] of urls) {
      const path = new URL(url).pathname;
      const html = withoutScripts(await htmlFor(path));
      const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
      const description = html.match(/name="description" content="([^"]+)"/)?.[1];
      assert.ok(title && !titles.has(title), path);
      assert.ok(description && !descriptions.has(description), path);
      titles.add(title);
      descriptions.add(description);

      const images = html.match(/<img\b[^>]*>/g) ?? [];
      const primary = images.filter(tag => /fetchpriority="high"/i.test(tag));
      assert.equal(primary.length, 1, path);
      assert.match(primary[0], /loading="eager"/);
      assert.match(primary[0], /\.webp/);
      for (const image of images) {
        if (image !== primary[0]) assert.match(image, /loading="lazy"/, path);
        if (/\.webp|tennis-ball-illustrated|google-play-badge/.test(image)) {
          assert.match(image, /sizes="[^"]+"/, path);
          assert.match(image, /srcset=/i, path);
        }
      }
    }
    assert.equal(titles.size, urls.length);
  });
}
