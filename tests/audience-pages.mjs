import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";
import { assertSmartDownloads } from "./download-links.mjs";
import { escapeHtml, readJsonLd, withoutScripts } from "./html.mjs";

export const locales = [
  {
    code: "en", lang: "en", prefix: "", players: "/players", training: "/tennis-lessons", coaches: "/coaches",
    hub: "/guides", label: "Guides", menu: ["Players", "Lessons", "For coaches", "About us"],
    choices: ["I want to play", "I need a coach", "I’m a coach"],
    title: "The tennis community in one place.", mission: "Our mission",
  },
  {
    code: "sr", lang: "sr-Latn", prefix: "/sr", players: "/sr/igraci", training: "/sr/treninzi", coaches: "/sr/treneri",
    hub: "/sr/vodici", label: "Vodiči", menu: ["Igrači", "Treninzi", "Za trenere", "O nama"],
    choices: ["Želim da igram", "Tražim trenera", "Ja sam trener"],
    title: "Teniska zajednica na jednom mestu.", mission: "Naša misija",
  },
  {
    code: "ru", lang: "ru", prefix: "/ru", players: "/ru/igroki", training: "/ru/trenirovki", coaches: "/ru/trenery",
    hub: "/ru/rukovodstva", label: "Руководства", menu: ["Игроки", "Тренировки", "Тренерам", "О нас"],
    choices: ["Хочу играть", "Ищу тренера", "Я тренер"],
    title: "Теннисное сообщество в одном месте.", mission: "Наша миссия",
  },
];

const roles = ["players", "training", "coaches"];
export const audiencePaths = locales.flatMap(locale => roles.map(role => locale[role]));

const screens = {
  players: {
    players: ["tennect-players-search-v2.webp", "feature_01"],
    courts: ["tennect-courts-search-v2.webp", "feature_02"],
    match: ["tennect-gallery-match-ios.webp", "feature_03"],
    progress: ["tennect-gallery-ranking-ios.webp", "feature_progress"],
  },
  training: {
    coaches: ["tennect-coaches-search-v2.webp", "feature_coach_search"],
    profile: ["tennect-ios-coach-public-overview.webp", "feature_coach_profile"],
    formats: ["tennect-ios-coach-public-details.webp", "feature_training_formats"],
    request: ["tennect-ios-coach-public-slots.webp", "feature_training_request"],
  },
};

const heroScreens = {
  players: "tennect-match-post-v2-ios.webp",
  training: "tennect-gallery-availability-ios.webp",
  coaches: "tennect-coach-profile-v2.webp",
};

async function localizedContent(locale) {
  const source = await readFile(new URL(`../app/i18n/${locale}.ts`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  const dictionary = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
  return dictionary[locale];
}

function assertHome(locale, html) {
  assert.ok(html.includes(screens.training.profile[0]));
  assert.ok(html.includes({
    en: "Tennect is a tennis app",
    sr: "Tennect je aplikacija za tenis",
    ru: "Tennect — приложение для тенниса",
  }[locale.code]));
  const [players, training, coaches, about] = locale.menu;
  const expected = [
    [locale.players, players], [locale.training, training], [locale.coaches, coaches],
    [locale.hub, locale.label], ["#about", about],
  ];
  const header = html.match(/<header\b[^>]*>(.*?)<\/header>/s)?.[1];
  assert.ok(header);
  const menus = [...header.matchAll(/<nav\b[^>]*>(.*?)<\/nav>/gs)];
  assert.equal(menus.length, 2, "desktop and mobile");
  for (const [, menu] of menus) {
    const links = [...menu.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs)];
    assert.deepEqual(links.map(([, href, label]) => [href, label]), expected);
  }
  assert.match(html, /<section id="about"[^>]*aria-labelledby="about-title"/);
  assert.ok(html.includes(`<h2 id="about-title">${locale.title}</h2>`));
  assert.ok(html.includes(`<h3>${locale.mission}</h3>`));
  const choices = [...html.matchAll(/<a\b[^>]*data-role="([^"]+)"[^>]*>(.*?)<\/a>/gs)];
  assert.deepEqual(choices.map(([, role]) => role), roles);
  assert.deepEqual(choices.map(([, , text]) => text.match(/<strong>(.*?)<\/strong>/)?.[1]), locale.choices);
  for (const [tag, role] of choices) {
    assert.ok(tag.includes(`href="${locale[role]}"`));
    assert.match(tag, /data-analytics-event="select_content"/);
    assert.match(tag, /data-analytics-content-type="audience"/);
    assert.ok(tag.includes(`data-analytics-content-id="${role}"`));
    assert.match(tag, /data-analytics-placement="home_hero"/);
  }
  assert.match(html, /<a\b(?=[^>]*data-analytics-event="app_download_click")[^>]*data-analytics-placement="home_hero"/);
  assertSmartDownloads(html, 3);
}

function assertFaq(source, html, items, page) {
  const section = html.match(/<section\b[^>]*id="faq"[^>]*>(.*?)<\/section>/s)?.[1];
  assert.ok(section, page);
  const expected = items.filter(item => item.page === page);
  assert.equal(expected.length, { home: 5, players: 4, training: 1, coaches: 3 }[page]);
  assert.equal((section.match(/<details\b/g) ?? []).length, expected.length);
  for (const { question, answer } of expected) {
    assert.ok(section.includes(escapeHtml(question)), question);
    assert.ok(section.includes(escapeHtml(answer)), answer);
  }
  if (page === "home") {
    const faq = readJsonLd(source).find(schema => schema["@type"] === "FAQPage");
    assert.deepEqual(faq?.mainEntity, expected.map(({ question, answer }) => ({
      "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
    })));
  }
}

function assertGrid(source, html, content, role, path) {
  if (role === "training") {
    assert.doesNotMatch(source, /tennect-(?:coach-(?:requests|profile)-v2|ios-coach-formats)\.webp/);
  }
  assert.doesNotMatch(html, /app-gallery|data-gallery-item|player-instructions|player-guide-|id="how-it-works"/);
  assert.equal((html.match(/class="feature-grid"/g) ?? []).length, 1);
  assert.equal((html.match(/aria-haspopup="dialog"/g) ?? []).length, 4);
  assert.equal((html.match(/data-phone-model="iphone"/g) ?? []).length, 5);
  const grid = html.match(/<section class="feature-grid"[^>]*>(.*?)<\/section>/s)?.[1];
  assert.ok(grid, path);
  const cards = [...grid.matchAll(/<article\b[^>]*data-feature="([^"]+)"[^>]*>(.*?)<\/article>/gs)];
  assert.deepEqual(cards.map(([, id]) => id), Object.keys(screens[role]));
  for (const [card, id] of cards) {
    const [image, analyticsId] = screens[role][id];
    const item = content.features[id];
    assert.ok(card.includes(`id="feature-${id}"`), path);
    assert.ok(card.includes(`data-analytics-content-id="${analyticsId}"`));
    assert.match(card, /data-analytics-event="select_content"/);
    assert.match(card, /aria-haspopup="dialog"/);
    assert.match(card, /data-phone-model="iphone"/);
    assert.ok(card.includes(image), image);
    assert.ok(card.includes(`alt="${escapeHtml(item.alt)}"`));
    assert.ok(card.includes(`<h3>${escapeHtml(item.title)}</h3>`));
    assert.ok(card.includes(`<p>${escapeHtml(item.copy)}</p>`));
  }
  if (role === "players") {
    // Detail slides remain available in the dialog props, not as a second visible gallery.
    assert.ok(source.includes(content.aria.nextSlide));
    for (const key of ["availability", "edit", "privacy", "news"]) {
      const slide = content.featureSlides[key];
      for (const text of [slide.title, ...slide.details, ...(slide.options ?? [])]) {
        assert.ok(source.includes(text), `${path}: missing dialog copy ${text}`);
      }
      assert.ok(!html.includes(`<h3>${escapeHtml(slide.title)}</h3>`));
    }
  }
}

export function registerAudienceTests({ htmlFor, render, origin }) {
  for (const locale of locales) {
    let dictionary;
    for (const role of ["home", ...roles]) {
      const path = role === "home" ? locale.prefix || "/" : locale[role];
      test(`shows focused content and FAQs on ${path}`, async () => {
        dictionary ??= localizedContent(locale.code);
        const [content, source] = await Promise.all([dictionary, htmlFor(path)]);
        const html = withoutScripts(source);
        assertFaq(source, html, content.faq.items, role);
        if (role === "home") return assertHome(locale, html);
        assertSmartDownloads(html, 3);
        assert.ok(html.includes(`href="${locale.prefix || "/"}#about">${locale.menu[3]}</a>`));
        assert.ok(html.includes(`href="${path}" aria-current="page"`));
        assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
        for (const other of locales) {
          assert.ok(html.includes(`href="${other[role]}" hrefLang="${other.lang}"`), path);
          assert.ok(html.includes(`hrefLang="${other.lang}" href="${origin}${other[role]}"`), path);
        }
        const hero = html.match(/<section\b[^>]*aria-labelledby="hero-title"[^>]*>(.*?)<\/section>/s)?.[1];
        assert.ok(hero?.includes(heroScreens[role]), path);
        if (role !== "coaches") assertGrid(source, html, content, role, path);
      });
    }
  }

  test("serves all player and lesson feature screens", async () => {
    const images = new Set([
      ...Object.values(heroScreens),
      ...Object.values(screens).flatMap(group => Object.values(group).map(([name]) => name)),
      "tennect-gallery-news-ios.webp",
    ]);
    await Promise.all([...images].map(async name => {
      const response = await render(`/media/${name}`);
      assert.equal(response.status, 200, name);
      assert.equal(response.headers.get("content-type"), "image/webp", name);
    }));
  });
}
