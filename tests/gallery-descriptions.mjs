import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import ts from "typescript";

const variants = [
  ["en", "/players", "Next instruction"],
  ["sr", "/sr/igraci", "Sledeće uputstvo"],
  ["ru", "/ru/igroki", "Следующая инструкция"],
];

function escapeHtml(text) {
  const entities = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;" };
  return text.replace(/[&<>"']/g, (character) => entities[character]);
}

async function localizedContent(locale) {
  const source = await readFile(new URL(`../app/i18n/${locale}.ts`, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  });
  const dictionary = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString("base64")}`);
  return dictionary[locale];
}

export function registerGalleryDescriptionTests(htmlFor) {
  for (const [locale, path, nextSlide] of variants) {
    test(`shows short ${locale} gallery descriptions without a duplicate guide`, async () => {
      const [html, content] = await Promise.all([htmlFor(path), localizedContent(locale)]);
      // Serialized client props are not visible HTML content.
      const readable = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
      const gallery = readable.match(/<section class="app-gallery"[^>]*>(.*?)<\/section>/s)?.[1];
      assert.ok(gallery);
      assert.equal((gallery.match(/class="gallery-description"/g) ?? []).length, 6);
      for (const [id, item] of Object.entries(content.gallery.items)) {
        const card = gallery.match(new RegExp(`data-gallery-item="${id}">(.+?)</figure>`, "s"))?.[1];
        assert.ok(card?.includes(`<span class="gallery-item-title">${escapeHtml(item.label)}</span>`));
        assert.ok(card.includes(`<p class="gallery-description">${escapeHtml(item.copy)}</p>`));
        assert.match(card, /data-phone-model="iphone"/);
        assert.match(card, /aria-haspopup="dialog"/);
      }
      assert.doesNotMatch(readable, /player-instructions|player-guide-/);
      assert.equal((readable.match(/aria-haspopup="dialog"/g) ?? []).length, 10);
      assert.equal((readable.match(/data-phone-model="iphone"/g) ?? []).length, 11);
      const featureGrid = readable.match(/<section class="feature-grid"[^>]*>(.*?)<\/section>/s)?.[1];
      assert.ok(featureGrid);
      assert.doesNotMatch(featureGrid, /gallery-description/);
      // Detailed instructions remain available to the existing client dialog.
      const walkthrough = content.gallery.items.availability.walkthrough;
      for (const text of [walkthrough.title, ...walkthrough.details, walkthrough.privacy.title, ...walkthrough.privacy.details, nextSlide]) {
        assert.ok(html.includes(text), `${path}: missing dialog copy ${text}`);
      }
    });
  }
}
