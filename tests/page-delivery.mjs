import assert from "node:assert/strict";
import test from "node:test";
import { withoutScripts } from "./html.mjs";

export function registerPageDeliveryTests({ htmlFor, render }) {
  async function sitemapPages() {
    const sitemap = await (await render("/sitemap.xml")).text();
    const pages = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url));
    assert.ok(pages.length > 0);
    return pages;
  }

  test("each page shares a unique localized 1200×630 PNG on Open Graph and Twitter", async () => {
    const urls = await sitemapPages();
    const cards = new Set();
    for (const { origin, pathname } of urls) {
      const locale = pathname.match(/^\/(ru|sr)(?:\/|$)/)?.[1] ?? "en";
      const html = withoutScripts(await htmlFor(pathname));
      const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
      assert.ok(image?.startsWith(origin + "/share/" + locale + "/"), pathname);
      assert.equal(html.match(/name="twitter:image" content="([^"]+)"/)?.[1], image, pathname);
      assert.match(html, /property="og:image:alt" content="[^"]+"/, pathname);
      const response = await render(new URL(image).pathname);
      assert.equal(response.status, 200, image);
      assert.match(response.headers.get("content-type"), /^image\/png/, image);
      const bytes = Buffer.from(await response.arrayBuffer());
      assert.equal(bytes.readUInt32BE(16), 1200, image);
      assert.equal(bytes.readUInt32BE(20), 630, image);
      cards.add(bytes.toString("base64"));
    }
    assert.equal(cards.size, urls.length);
  });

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
    const urls = await sitemapPages();
    const titles = new Set();
    const descriptions = new Set();
    for (const { pathname: path } of urls) {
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
