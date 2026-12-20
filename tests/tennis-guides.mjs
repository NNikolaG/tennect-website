import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { assertSmartDownloads } from "./download-links.mjs";
import { escapeHtml, readJsonLd, withoutScripts } from "./html.mjs";

const locales = [
  { code: "en", lang: "en", prefix: "", players: "/players", coaches: "/coaches" },
  { code: "sr", lang: "sr-Latn", prefix: "/sr", players: "/sr/igraci", coaches: "/sr/treneri" },
  { code: "ru", lang: "ru", prefix: "/ru", players: "/ru/igroki", coaches: "/ru/trenery" },
];
const topics = [
  {
    id: "findPartner", audience: "players", feature: "feature-players",
    slugs: ["find-tennis-partner", "pronadji-partnera-za-tenis", "nayti-partnera-po-tennisu"],
    titles: ["How to find a tennis partner at your level", "Kako pronaći partnera za tenis svog nivoa", "Как найти партнёра по теннису своего уровня"],
    screens: ["tennect-players-search-v2.webp", "tennect-gallery-match-ios.webp"],
  },
  {
    id: "findCoach", audience: "players", feature: "feature-coaches",
    slugs: ["find-tennis-coach", "pronadji-teniskog-trenera", "nayti-tennisnogo-trenera"],
    titles: ["How to choose a tennis coach", "Kako izabrati teniskog trenera", "Как выбрать тренера по теннису"],
    screens: ["tennect-coaches-search-v2.webp", "tennect-gallery-availability-ios.webp"],
  },
  {
    id: "firstLesson", audience: "players", feature: "feature-coaches",
    slugs: ["book-first-tennis-lesson", "zakazi-prvi-teniski-trening", "zapis-na-pervuyu-trenirovku"],
    titles: ["How to book your first tennis lesson with Tennect", "Kako zakazati prvi trening preko Tennecta", "Как записаться на первую тренировку через Tennect"],
    screens: ["tennect-coaches-search-v2.webp", "tennect-gallery-availability-ios.webp"],
  },
  {
    id: "coachSchedule", audience: "coaches", feature: "coach-availability",
    slugs: ["manage-tennis-coaching", "organizacija-termina-za-trenere", "raspisanie-tennisnogo-trenera"],
    titles: ["How coaches manage availability and lesson requests", "Kako trener organizuje termine i zahteve za trening", "Как тренеру организовать расписание и заявки на тренировки"],
    screens: ["tennect-coach-schedule-v2.webp", "tennect-ios-coach-workdays.webp", "tennect-ios-coach-periods.webp", "tennect-coach-requests-v2.webp"],
  },
];
const route = (topic, index) => `${locales[index].prefix}/${topic.slugs[index]}`;
const count = (html, pattern) => (html.match(pattern) ?? []).length;

function assertGuideSchemas(schemas, html, topic, locale, origin, path) {
  const url = origin + path;
  function schemaFor(type) {
    const matches = schemas.filter((entry) => entry["@type"] === type);
    assert.equal(matches.length, 1, `${path}: expected one ${type} script`);
    assert.equal(matches[0]["@context"], "https://schema.org");
    return matches[0];
  }

  const article = schemaFor("Article");
  assert.equal(article.url, url);
  assert.equal(article.mainEntityOfPage, url);
  assert.equal(article.inLanguage, locale.lang);
  assert.equal(escapeHtml(article.headline), html.match(/<h1>([^<]+)<\/h1>/)?.[1]);
  assert.equal(escapeHtml(article.description), html.match(/<meta name="description" content="([^"]+)"/)?.[1]);
  assert.deepEqual(article.image, topic.screens.map((image) => `${origin}/media/${image}`));
  for (const organization of [article.author, article.publisher]) {
    assert.equal(organization["@type"], "Organization");
    assert.equal(organization.name, "Tennect");
    assert.equal(organization.url, `${origin}/`);
  }

  const trail = schemaFor("BreadcrumbList").itemListElement;
  assert.equal(trail.length, 2);
  const parent = locale[topic.audience];
  const labels = html.match(/<ol><li><a href="([^"]+)">([^<]+)<\/a><\/li><li aria-current="page">([^<]+)<\/li><\/ol>/);
  assert.equal(labels?.[1], parent, `${path}: visible breadcrumb parent`);
  for (const [i, item] of trail.entries()) {
    assert.equal(item["@type"], "ListItem");
    assert.equal(item.position, i + 1);
    assert.equal(item.item, i === 0 ? origin + parent : url);
    assert.equal(escapeHtml(item.name), labels[i + 2]);
  }
}

export function registerTennisGuideTests({ htmlFor, render, origin }) {
  for (const [index, locale] of locales.entries()) {
    for (const topic of topics) {
      test(`renders the ${topic.id} guide and original screens without JavaScript in ${locale.code}`, async () => {
        const path = route(topic, index);
        const source = await htmlFor(path);
        const html = withoutScripts(source);
        assertGuideSchemas(readJsonLd(source), html, topic, locale, origin, path);
        assert.ok(html.includes(`<html lang="${locale.lang}"`));
        assert.equal(count(html, /<h1\b/g), 1);
        assert.ok(html.includes(`<h1>${topic.titles[index]}</h1>`));
        assert.ok(html.includes(`data-tennis-guide="${topic.id}"`));
        const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
        assert.ok(title?.startsWith(topic.titles[index]), path);
        assert.equal(count(title, /Tennect/gi), 1, `${path}: include the brand only once`);
        assert.ok(html.includes(`property="og:title" content="${title}"`));
        assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
        assert.ok(html.includes(`property="og:url" content="${origin}${path}"`));
        assert.match(html, /<meta name="description" content="[^"]+"/);
        for (const [otherIndex, other] of locales.entries()) {
          const translated = route(topic, otherIndex);
          assert.ok(html.includes(`href="${translated}" hrefLang="${other.lang}"`), "language menu retains the topic");
          assert.ok(html.includes(`hrefLang="${other.lang}" href="${origin}${translated}"`), "hreflang retains the topic");
        }
        assert.ok(html.includes(`hrefLang="x-default" href="${origin}${route(topic, 0)}"`));
        const steps = html.match(/<section[^>]+id="training-steps"[^>]*>(.*?)<\/section>/s)?.[1];
        assert.ok(steps);
        assert.equal(count(steps, /<li>/g), 4);
        assert.equal(count(html, /<details>/g), 2, "FAQ answers are present in initial HTML");
        assert.equal(count(html, /data-phone-model="iphone"/g), topic.screens.length);
        for (const screen of topic.screens) assert.ok(html.includes(screen), screen);
        assert.ok(html.includes(`data-analytics-placement="guide_${topic.id}_hero"`));
        assertSmartDownloads(html, 3);
        const parent = locale[topic.audience];
        assert.ok(html.includes(`href="${parent}#${topic.feature}" data-guide-feature-link`));
        assert.ok((await htmlFor(parent)).includes(`id="${topic.feature}"`), "feature target exists");
        const related = html.match(/<section[^>]*data-guide-library[^>]*>(.*?)<\/section>/s)?.[1];
        assert.ok(related);
        assert.equal(count(related, /data-guide-link=/g), 3);
        assert.ok(!related.includes(`data-guide-link="${topic.id}"`), "no self-link in related guides");
        for (const other of topics.filter((item) => item.id !== topic.id)) {
          assert.ok(related.includes(`href="${route(other, index)}"`));
        }
      });
    }

    test(`links the guide collection from the correct audiences in ${locale.code}`, async () => {
      for (const audience of ["players", "coaches"]) {
        const html = withoutScripts(await htmlFor(locale[audience]));
        const library = html.match(/<section[^>]*data-guide-library[^>]*>(.*?)<\/section>/s)?.[1];
        assert.ok(library);
        const expected = topics.filter((topic) => topic.audience === audience);
        assert.equal(count(library, /data-guide-link=/g), expected.length);
        for (const topic of expected) assert.ok(library.includes(`href="${route(topic, index)}"`));
        assert.doesNotMatch(html, /data-tennis-guide=|id="training-steps"/, "parent pages link to, not duplicate, full guides");
      }
      const descriptions = await Promise.all(topics.map(async (topic) => {
        const html = await htmlFor(route(topic, index));
        return html.match(/<meta name="description" content="([^"]+)"/)?.[1];
      }));
      assert.equal(new Set(descriptions).size, 4, "each intent has a unique description");
    });
  }

  test("keeps guide metadata off home and audience pages", async () => {
    for (const locale of locales) {
      for (const path of [locale.prefix || "/", locale.players, locale.coaches]) {
        const schemas = readJsonLd(await htmlFor(path));
        assert.ok(!schemas.some((schema) => ["Article", "BreadcrumbList"].includes(schema["@type"])), path);
      }
    }
  });

  test("keeps descriptions and gallery headings distinct on each page", async () => {
    const sitemap = await (await render("/sitemap.xml")).text();
    for (const [, url] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
      const path = new URL(url).pathname;
      const html = withoutScripts(await htmlFor(path));
      const seen = new Set();
      for (const [, text] of html.matchAll(/<(?:p|h4)\b[^>]*>([^<]+)<\//g)) {
        const value = text.trim().replace(/\s+/g, " ");
        assert.ok(!seen.has(value), `${path}: repeated copy: ${value}`);
        seen.add(value);
      }
    }
  });

  test("statically publishes all twelve guide URLs and preserves the original coach-guide addresses", async () => {
    const manifest = JSON.parse(await readFile(new URL("../.next/prerender-manifest.json", import.meta.url), "utf8"));
    const sitemap = await (await render("/sitemap.xml")).text();
    assert.equal(count(sitemap, /<loc>/g), 21);
    for (const topic of topics) {
      for (const index of locales.keys()) {
        const path = route(topic, index);
        assert.ok(manifest.routes[path], `${path} is pre-rendered`);
        assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`));
      }
    }
    for (const path of ["/sr/find-tennis-coach", "/ru/pronadji-teniskog-trenera", "/sr/book-first-tennis-lesson", "/find-tennis-coach/not-a-page"]) {
      assert.equal((await render(path)).status, 404, path);
    }
  });
}
