import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { assertSmartDownloads } from "./download-links.mjs";
import { escapeHtml, readJsonLd, withoutScripts } from "./html.mjs";

const locales = [
  { code: "en", lang: "en", prefix: "", players: "/players", coaches: "/coaches", hub: "/guides", label: "Guides" },
  { code: "sr", lang: "sr-Latn", prefix: "/sr", players: "/sr/igraci", coaches: "/sr/treneri", hub: "/sr/vodici", label: "Vodiči" },
  { code: "ru", lang: "ru", prefix: "/ru", players: "/ru/igroki", coaches: "/ru/trenery", hub: "/ru/rukovodstva", label: "Руководства" },
];
const topics = [
  {
    id: "startTennis", audience: "players", feature: "feature-coaches",
    slugs: ["start-tennis-as-an-adult", "kako-poceti-igrati-tenis", "kak-nachat-igrat-v-tennis"],
    titles: ["How to start playing tennis as an adult", "Kako početi da igraš tenis kao odrasla osoba", "Как начать играть в теннис во взрослом возрасте"],
    screens: ["tennect-coaches-search-v2.webp", "tennect-players-search-v2.webp"],
  },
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

function schemaFor(schemas, type, path) {
  const matches = schemas.filter((entry) => entry["@type"] === type);
  assert.equal(matches.length, 1, `${path}: expected one ${type} script`);
  assert.equal(matches[0]["@context"], "https://schema.org");
  return matches[0];
}

function assertNavigation(html, locale, current) {
  const header = html.match(/<header\b[^>]*>(.*?)<\/header>/s)?.[1];
  assert.ok(header);
  const menus = [...header.matchAll(/<nav\b[^>]*>(.*?)<\/nav>/gs)];
  assert.equal(menus.length, 2, "desktop and mobile menus");
  for (const [, menu] of menus) {
    const links = [...menu.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs)];
    const hubIndex = links.findIndex(([, href]) => href === locale.hub);
    assert.ok(hubIndex > 0, `missing ${locale.hub}`);
    assert.equal(links[hubIndex - 1][1], locale.coaches);
    assert.ok(links[hubIndex + 1]?.[1].endsWith("#about"));
    const [hubLink, , label] = links[hubIndex];
    assert.equal(label, locale.label);
    assert.equal(hubLink.match(/aria-current="([^"]+)"/)?.[1], current);
  }
}

function assertLocalizedRoute(html, index, origin, topic) {
  const pathFor = i => topic ? route(topic, i) : locales[i].hub;
  const path = pathFor(index);
  const locale = locales[index];
  assertNavigation(html, locale, topic ? "location" : "page");
  assert.ok(html.includes(`<html lang="${locale.lang}"`));
  assert.equal(count(html, /<h1\b/g), 1);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title, path);
  if (topic) assert.ok(title.startsWith(topic.titles[index]), path);
  assert.equal(count(title, /Tennect/gi), 1, `${path}: include the brand only once`);
  assert.ok(html.includes(`property="og:title" content="${title}"`));
  assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
  assert.ok(html.includes(`property="og:url" content="${origin}${path}"`));
  assert.match(html, /<meta name="description" content="[^"]+"/);
  for (const [i, other] of locales.entries()) {
    const translated = pathFor(i);
    assert.ok(html.includes(`href="${translated}" hrefLang="${other.lang}"`), "language menu retains the topic");
    assert.ok(html.includes(`hrefLang="${other.lang}" href="${origin}${translated}"`), "hreflang retains the topic");
  }
  assert.ok(html.includes(`hrefLang="x-default" href="${origin}${pathFor(0)}"`));
}

function assertGuideSchemas(schemas, html, topic, locale, origin, path) {
  const url = origin + path;
  const article = schemaFor(schemas, "Article", path);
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

  const trail = schemaFor(schemas, "BreadcrumbList", path).itemListElement;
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
    test(`lists every guide once in the ${locale.code} hub and its structured data`, async () => {
      const source = await htmlFor(locale.hub);
      const html = withoutScripts(source);
      assertLocalizedRoute(html, index, origin);
      assert.match(html, /<img\b(?=[^>]*coach-demo-forehand\.webp)[^>]*loading="eager"/);
      for (const audience of ["players", "coaches"]) {
        assert.equal(count(html, new RegExp(` id="${audience}"`, "g")), 1);
      }
      const links = [...html.matchAll(/<a\b[^>]*data-guide-link="([^"]+)"[^>]*>(.*?)<\/a>/gs)];
      assert.deepEqual(links.map(([, id]) => id), topics.map(topic => topic.id));
      assert.deepEqual(links.filter(([tag]) => tag.includes("data-featured=")).map(([, id]) => id), ["startTennis"]);
      for (const [i, [anchor, , content]] of links.entries()) {
        assert.ok(anchor.includes(`href="${route(topics[i], index)}"`), topics[i].id);
        assert.ok(content.includes(escapeHtml(topics[i].titles[index])), topics[i].id);
      }
      const schemas = readJsonLd(source);
      assert.ok(!schemas.some(schema => schema["@type"] === "Article"));
      const collection = schemaFor(schemas, "CollectionPage", locale.hub);
      assert.equal(collection.url, origin + locale.hub);
      assert.equal(collection.inLanguage, locale.lang);
      assert.equal(collection.mainEntity["@type"], "ItemList");
      const items = collection.mainEntity.itemListElement;
      assert.deepEqual(items.map(item => item.position), topics.map((_, i) => i + 1));
      assert.deepEqual(items.map(item => item.url ?? item.item?.url ?? item.item), topics.map(topic => origin + route(topic, index)));
    });

    for (const topic of topics) {
      test(`renders the ${topic.id} guide and original screens without JavaScript in ${locale.code}`, async () => {
        const path = route(topic, index);
        const source = await htmlFor(path);
        const html = withoutScripts(source);
        assertGuideSchemas(readJsonLd(source), html, topic, locale, origin, path);
        assertLocalizedRoute(html, index, origin, topic);
        assert.ok(html.includes(`<h1>${topic.titles[index]}</h1>`));
        assert.ok(html.includes(`data-tennis-guide="${topic.id}"`));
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
        assert.equal(count(related, /data-guide-link=/g), topics.length - 1);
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
      assert.equal(new Set(descriptions).size, topics.length, "each intent has a unique description");
    });
  }

  test("keeps guide metadata off home and audience pages", async () => {
    for (const locale of locales) {
      for (const path of [locale.prefix || "/", locale.players, locale.coaches]) {
        const source = await htmlFor(path);
        assertNavigation(withoutScripts(source), locale);
        const schemas = readJsonLd(source);
        assert.ok(!schemas.some((schema) => ["Article", "BreadcrumbList", "CollectionPage"].includes(schema["@type"])), path);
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

  test("statically publishes all localized guide pages and indexes", async () => {
    const manifest = JSON.parse(await readFile(new URL("../.next/prerender-manifest.json", import.meta.url), "utf8"));
    const sitemap = await (await render("/sitemap.xml")).text();
    assert.equal(count(sitemap, /<loc>/g), locales.length * (4 + topics.length));
    for (const [index, locale] of locales.entries()) {
      for (const path of [locale.hub, ...topics.map(topic => route(topic, index))]) {
        assert.ok(manifest.routes[path], `${path} is pre-rendered`);
        assert.ok(sitemap.includes(`<loc>${origin}${path}</loc>`));
      }
    }
    for (const path of ["/sr/guides", "/ru/vodici", "/sr/find-tennis-coach", "/ru/pronadji-teniskog-trenera", "/sr/book-first-tennis-lesson", "/find-tennis-coach/not-a-page"]) {
      assert.equal((await render(path)).status, 404, path);
    }
  });
}
