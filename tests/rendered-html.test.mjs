import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { access, readFile } from "node:fs/promises";
import { createServer } from "node:net";
import test, { after, before } from "node:test";
import { fileURLToPath } from "node:url";

const projectRoot = new URL("../", import.meta.url);
const projectRootPath = fileURLToPath(projectRoot);
const expectedSiteOrigin = process.env.SITE_URL ?? "http://localhost:3000";
let appProcess;
let baseUrl;

async function availablePort() {
  const server = createServer();
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });
  const address = server.address();
  const port = typeof address === "object" && address ? address.port : null;
  await new Promise((resolve) => server.close(resolve));
  assert.ok(port);
  return port;
}

async function waitForServer(url, processHandle) {
  const deadline = Date.now() + 20_000;

  while (Date.now() < deadline) {
    if (processHandle.exitCode !== null) {
      throw new Error(`Next.js server exited with code ${processHandle.exitCode}`);
    }
    try {
      const response = await fetch(url);
      if (response.ok) return;
    } catch {
      // The server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 150));
  }

  throw new Error("Timed out waiting for the Next.js production server");
}

before(async () => {
  const port = await availablePort();
  baseUrl = `http://127.0.0.1:${port}`;
  appProcess = spawn(
    process.execPath,
    [
      fileURLToPath(
        new URL("../node_modules/next/dist/bin/next", import.meta.url),
      ),
      "start",
      "--hostname",
      "127.0.0.1",
      "--port",
      String(port),
    ],
    {
      cwd: projectRootPath,
      env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
      stdio: ["ignore", "pipe", "pipe"],
    },
  );

  await waitForServer(baseUrl, appProcess);
}, { timeout: 30_000 });

after(async () => {
  if (!appProcess || appProcess.exitCode !== null) return;
  appProcess.kill("SIGTERM");
  await new Promise((resolve) => appProcess.once("exit", resolve));
}, { timeout: 10_000 });

async function render(pathname = "/") {
  return fetch(`${baseUrl}${pathname}`, {
    headers: { accept: "text/html" },
  });
}

async function htmlFor(pathname) {
  const response = await render(pathname);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  return response.text();
}

test("renders the English Tennect landing page", async () => {
  const html = await htmlFor("/");

  assert.match(html, /<html lang="en"/);
  assert.match(
    html,
    /<title>Tennect — Find Tennis Players, Coaches &amp; Courts Near You<\/title>/,
  );
  assert.match(
    html,
    /Find tennis players, coaches and courts near you\./,
  );
  assert.match(html, /Play\. Coach\. Connect\./);
  assert.match(
    html,
    /Tennect app’s player search screen/,
  );
  assert.match(html, /tennect-players-search-v2\.webp/);
  assert.doesNotMatch(html, /class="hero-side/);
  assert.match(html, /Download Tennect/);
  assert.match(html, /Download Tennect on Google Play/);
  assert.match(html, /href="\/players"[^>]*data-role="players"/);
  assert.match(html, /href="\/coaches"[^>]*data-role="coaches"/);
  assert.match(html, /Is Tennect free\?/);
  assert.match(html, /Requires iOS 18\.6|requires iOS 18\.6/);
  assert.match(html, /https:\/\/apple\.co\/3RAyuwX/);
  assert.match(html, /https:\/\/teal-starship-35c661\.netlify\.app/);
  assert.match(html, /google-play-badge-en\.png/);
  assert.doesNotMatch(html, /Android version coming soon|class="android-soon-card"/);
  assert.doesNotMatch(html, /Get early access|Get launch updates/);
  assert.doesNotMatch(html, /codex-preview|Building your site/);
});

test("renders Serbian and Russian localized routes", async () => {
  const [serbian, russian] = await Promise.all([
    htmlFor("/sr"),
    htmlFor("/ru"),
  ]);

  assert.match(serbian, /<html lang="sr-Latn"/);
  assert.match(
    serbian,
    /<title>Tennect — Aplikacija za tenis, igrače, trenere i terene<\/title>/,
  );
  assert.match(serbian, /Pronađi igrače, trenere i terene u blizini/);
  assert.match(serbian, /Kako da pronađem partnera za tenis u blizini\?/);
  assert.match(serbian, /Teniska zajednica na jednom mestu/);
  assert.doesNotMatch(serbian, /teniski turnir|online zakazivanje terena/i);
  assert.match(
    serbian,
    /Ekran za pretragu igrača u aplikaciji Tennect/,
  );
  assert.match(serbian, /Preuzmi Tennect/);
  assert.match(serbian, /Da li je Tennect besplatan\?/);
  assert.doesNotMatch(serbian, /Rani pristup|Prijavi se za novosti|Tennect-a/);
  assert.match(serbian, /google-play-badge-sr\.png/);
  assert.match(russian, /<html lang="ru"/);
  assert.match(
    russian,
    /Экран поиска игроков в приложении Tennect/,
  );
  assert.match(russian, /Скачать Tennect/);
  assert.match(russian, /Tennect бесплатный\?/);
  assert.match(russian, /google-play-badge-ru\.png/);
  assert.doesNotMatch(russian, /Ранний доступ/);
  assert.match(
    serbian,
    /https:\/\/superb-pavlova-bfabce\.netlify\.app/,
  );
  assert.match(
    russian,
    /https:\/\/animated-basbousa-5f9c2c\.netlify\.app/,
  );
});

test("answers player and coach questions in every localized FAQ", async () => {
  const variants = [
    ["/", "For players and coaches.", "How do I find a coach and request a lesson?", "How do I create a coach profile?", "How do I set my availability and respond to lesson requests?"],
    ["/sr", "Za igrače i trenere.", "Kako da pronađem trenera i zatražim trening?", "Kako da napravim profil trenera?", "Kako kao trener podešavam termine i odgovaram na zahteve?"],
    ["/ru", "Для игроков и тренеров.", "Как найти тренера и записаться на тренировку?", "Как создать профиль тренера?", "Как настроить расписание и отвечать на заявки?"],
  ];
  for (const [path, heading, ...questions] of variants) {
    const html = await htmlFor(path);
    const faq = html.match(/<section class="faq" id="faq">(.*?)<\/section>/s)?.[1];
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(([, json]) => JSON.parse(json));
    const structured = schemas.find((schema) => schema["@type"] === "FAQPage");
    assert.ok(faq?.includes(`<h2>${heading}</h2>`) && faq.includes("Coach Pro"), path);
    for (const question of questions) assert.ok(faq.includes(question) && structured?.mainEntity.some((entry) => entry.name === question), path);
  }
});

test("publishes only live features in global structured data", async () => {
  const [english, serbian, russian] = await Promise.all([
    htmlFor("/"),
    htmlFor("/sr"),
    htmlFor("/ru"),
  ]);
  const registrySource = await readFile(
    new URL("app/product-features.ts", projectRoot),
    "utf8",
  );

  assert.equal((english.match(/"@type":"WebSite"/g) ?? []).length, 1);
  assert.equal((english.match(/"@type":"Organization"/g) ?? []).length, 1);
  assert.doesNotMatch(serbian, /"@type":"WebSite"/);
  assert.doesNotMatch(russian, /"@type":"Organization"/);
  assert.match(serbian, /"@type":"MobileApplication"/);
  assert.match(serbian, /"featureList":\["Pronađi tenisere u blizini"/);
  assert.doesNotMatch(english, /name="keywords"/);
  assert.doesNotMatch(serbian, /name="keywords"/);
  assert.doesNotMatch(russian, /name="keywords"/);

  assert.match(english, /Find tennis coaches, request lessons and manage coaching availability/);
  assert.match(registrySource, /coaches: \{ status: "live" \}/);

  for (const feature of ["tournaments", "courtBooking"]) {
    assert.match(
      registrySource,
      new RegExp(`${feature}: \\{ status: "planned" \\}`),
    );
    assert.doesNotMatch(english, new RegExp(`"${feature}"`, "i"));
    assert.doesNotMatch(serbian, new RegExp(`"${feature}"`, "i"));
  }
});

test("preloads the hero image used above the fold", async () => {
  const html = await htmlFor("/");

  assert.match(
    html,
    /<link rel="preload" as="image"[^>]*tennect-players-search-v2\.webp/,
  );
});

test("serves static robots and localized sitemap metadata", async () => {
  const [robotsResponse, sitemapResponse] = await Promise.all([
    render("/robots.txt"),
    render("/sitemap.xml"),
  ]);

  assert.equal(robotsResponse.status, 200);
  assert.equal(sitemapResponse.status, 200);
  assert.ok(
    (await robotsResponse.text()).includes(
      `Sitemap: ${expectedSiteOrigin}/sitemap.xml`,
    ),
  );

  const sitemap = await sitemapResponse.text();
  assert.ok(sitemap.includes(`<loc>${expectedSiteOrigin}/sr</loc>`));
  for (const path of audiencePaths) {
    assert.ok(sitemap.includes(`<loc>${expectedSiteOrigin}${path}</loc>`));
  }
  assert.match(sitemap, /hreflang="sr-Latn"/);
  assert.match(sitemap, /hreflang="x-default"/);
});

const audiencePaths = [
  "/players", "/coaches", "/sr/igraci", "/sr/treneri", "/ru/igroki", "/ru/trenery",
];

test("pre-renders every public SEO route", async () => {
  const manifest = JSON.parse(
    await readFile(
      new URL(".next/prerender-manifest.json", projectRoot),
      "utf8",
    ),
  );

  for (const pathname of ["/", "/sr", "/ru", ...audiencePaths, "/robots.txt", "/sitemap.xml"]) {
    assert.ok(manifest.routes[pathname], `${pathname} must be pre-rendered`);
  }

  assert.equal((await render("/en")).status, 404);
  assert.equal((await render("/sr/trenery")).status, 404);
});

test("preserves the chosen audience when navigating or switching language", async () => {
  const [players, coaches, russian, english] = await Promise.all([
    htmlFor("/sr/igraci"),
    htmlFor("/sr/treneri"),
    htmlFor("/ru/trenery"),
    htmlFor("/coaches"),
  ]);

  assert.match(players, /Više vremena na terenu\./);
  assert.match(players, /Pronađi trenera i zatraži termin/);
  assert.match(coaches, /<h1 id="hero-title">Poveži se sa igračima\. Omogući im lako zakazivanje treninga\.<\/h1>/);
  assert.match(english, /<h1 id="hero-title"[^>]*><span>Connect with Players\. <\/span><span>Let Them Book Training <\/span><span>Sessions with You\.<\/span><\/h1>/);
  assert.match(russian, /<h1 id="hero-title">Общайтесь с игроками\. Упростите для них запись на тренировки\.<\/h1>/);
  assert.match(coaches, /Tri načina da zakažeš trening/);
  assert.match(russian, /Откройте удобное время для записи/);
  assert.ok(coaches.includes("Tvoj trenerski dan na Tennectu.") && russian.includes("Рабочий день тренера в приложении Tennect."));
  assert.match(coaches, /href="\/sr\/treneri" aria-current="page"/);
  assert.match(coaches, /href="\/coaches" hrefLang="en"/i);
  assert.match(coaches, /href="\/ru\/trenery" hrefLang="ru"/i);
  assert.match(players, /href="\/ru\/igroki" hrefLang="ru"/i);
  assert.match(coaches, /tennect-coach-profile-v2\.webp/);
  assert.match(coaches, /tennect-ios-coach-workdays\.webp/);
  assert.match(coaches, /tennect-coach-requests-v2\.webp/);
  for (const path of audiencePaths) {
    const html = await htmlFor(path);
    assert.ok(html.includes(`rel="canonical" href="${expectedSiteOrigin}${path}"`));
    assert.equal((html.match(/href="https:\/\/onelink\.to\/t6wzpr"/g) ?? []).length, 3);
  }
});

test("renders the localized coach guide without sample data panels", async () => {
  const variants = [
    ["/coaches", "Certifications", "without the app", "News → Posts", "From the court"],
    ["/sr/treneri", "Sertifikati", "bez aplikacije", "Vesti → Objave", "Sa terena"],
    ["/ru/trenery", "Сертификаты", "без приложения", "Новости → Публикации", "На корте"],
  ];
  const sections = ["profile", "availability", "bookings", "statistics", "media"];
  for (const [path, certificates, manual, posts, gallery] of variants) {
    const html = await htmlFor(path);
    let previous = -1;
    for (const section of sections) {
      assert.ok(html.includes(`href="#coach-${section}"`), `${path} ${section} link`);
      const current = html.indexOf(`<section id="coach-${section}"`);
      assert.ok(current > previous, `${path} ${section} order`);
      previous = current;
    }
    for (const snippet of [certificates, manual, posts, "Coach Pro", "30, 60", "tennect-coach-requests-v2.webp"]) {
      assert.ok(html.includes(snippet), `${path} missing ${snippet}`);
    }
    assert.doesNotMatch(html, /<meter\b|demoDisclosure|flowExample|fictional data|izmišljeni podaci|вымышленные данные|Mina Radović/i);
    assert.match(html, /<article[^>]*data-coach-news-demo/);
    const mediaStart = html.indexOf('<section id="coach-media"');
    const mediaSection = html.slice(mediaStart, html.indexOf("</section>", mediaStart));
    assert.ok(mediaSection.includes(`>${posts}</p>`));
    assert.ok(mediaSection.includes(`>${gallery}</h4>`));
    assert.doesNotMatch(mediaSection, /(?:· (?:Demo|Демо)<|\bDemo (?:photo|clip|coach|fotografija|klip|trenerka)\b|Демо-фото|Демо-ролик|Тренер в демо|coach-media-samples-note|с тестовыми данными|sa testnim podacima|using test data)/i);
    assert.doesNotMatch(mediaSection, /<(?:video|source)\b|\.mp4/i);
    assert.equal((mediaSection.match(/data-static-player=""/g) ?? []).length, 2);
    assert.doesNotMatch(mediaSection, />(?:Video|Видео)</);
    for (const key of ["service", "footwork"]) {
      assert.ok(mediaSection.includes(`data-coach-video-preview="${key}"`), `${path} ${key} preview`);
      assert.ok(mediaSection.includes(`coach-demo-${key}.webp`), `${path} ${key} image`);
    }
  }
  const captures = ["pricing", "levels", "formats", "locations", "certificates",
    "schedule", "workdays", "periods", "requests", "invite", "manual", "stats", "demand", "media-photos", "media-videos", "news"];
  const coaches = await htmlFor("/sr/treneri");
  assert.deepEqual([...coaches.matchAll(/data-coach-capture="([^"]+)"/g)].map((match) => match[1]), captures);
  assert.equal((coaches.match(/data-phone-model="iphone"/g) ?? []).length, 17);
  await Promise.all(captures.map(async (id) => {
    const path = ["requests", "schedule"].includes(id) ? `/media/tennect-coach-${id}-v2.webp` : `/media/tennect-ios-coach-${id}.webp`;
    const response = await render(path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("content-type"), "image/webp");
  }));
  await Promise.all(["forehand", "service", "footwork"].map(async (file) => {
    const path = `/media/coach-demo-${file}.webp`;
    const response = await render(path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("content-type"), "image/webp");
  }));
  for (const key of ["service", "footwork"]) {
    assert.equal((await render(`/media/coach-demo-${key}.mp4`)).status, 404);
  }
  const players = await htmlFor("/sr/igraci");
  assert.doesNotMatch(players, /id="coach-statistics"/);
  assert.equal((players.match(/data-phone-model="iphone"/g) ?? []).length, 11);
});

test("links to the localized Tennect mission from the home and audience navigation", async () => {
  const variants = [
    ["/", "/players", "/coaches", "Players", "Coaches", "About us", "The tennis community in one place.", "Our mission"],
    ["/sr", "/sr/igraci", "/sr/treneri", "Igrači", "Treneri", "O nama", "Teniska zajednica na jednom mestu.", "Naša misija"],
    ["/ru", "/ru/igroki", "/ru/trenery", "Игроки", "Тренеры", "О нас", "Теннисное сообщество в одном месте.", "Наша миссия"],
  ];
  for (const [home, players, coaches, playersLabel, coachesLabel, about, title, mission] of variants) {
    const [homepage, coachPage] = await Promise.all([htmlFor(home), htmlFor(coaches)]);
    const desktop = homepage.match(/<nav class="desktop-nav"[^>]*>(.*?)<\/nav>/)?.[1];
    const mobile = homepage.match(/<details class="mobile-menu">.*?<nav[^>]*>(.*?)<\/nav>/)?.[1];
    for (const nav of [desktop, mobile]) {
      assert.ok(nav?.includes(`href="${players}">${playersLabel}</a>`), home);
      assert.ok(nav?.includes(`href="${coaches}">${coachesLabel}</a>`), home);
      assert.ok(nav?.includes(`href="#about">${about}</a>`), home);
    }
    assert.ok(coachPage.includes(`href="${home}#about">${about}</a>`));
    assert.match(homepage, /<section id="about"[^>]*aria-labelledby="about-title"/);
    assert.ok(homepage.includes(`<h2 id="about-title">${title}</h2>`));
    assert.ok(homepage.includes(`<h3>${mission}</h3>`));
  }
});

test("keeps required public assets in the repository", async () => {
  await Promise.all([
    access(new URL("public/og.png", projectRoot)),
    access(new URL("public/media/tennect-icon.png", projectRoot)),
    access(new URL("public/media/tennect-profile-schedule.png", projectRoot)),
    access(new URL("public/media/tennect-edit-availability.png", projectRoot)),
    access(new URL("public/media/tennect-privacy-settings.png", projectRoot)),
    access(new URL("public/media/tennis-ball-illustrated.png", projectRoot)),
    access(new URL("public/media/app-store-badge-en.svg", projectRoot)),
    access(new URL("public/media/app-store-badge-ru.svg", projectRoot)),
    access(new URL("public/media/google-play-badge-en.png", projectRoot)),
    access(new URL("public/media/google-play-badge-sr.png", projectRoot)),
    access(new URL("public/media/google-play-badge-ru.png", projectRoot)),
  ]);
});

test("shows current iOS screens and coach discovery on every player page", async () => {
  const versions = [
    ["/players", /Find a coach and request a lesson/],
    ["/sr/igraci", /Pronađi trenera i zatraži termin/],
    ["/ru/igroki", /Найдите тренера и отправьте заявку/],
  ];
  const screens = {
    players: "tennect-players-search-v2.webp",
    coaches: "tennect-coaches-search-v2.webp",
    courts: "tennect-courts-search-v2.webp",
    match: "tennect-match-post-v2-ios.webp",
  };

  await Promise.all(versions.map(async ([pathname, coachTitle]) => {
    const html = await htmlFor(pathname);
    const grid = html.match(/<section class="feature-grid"[^>]*>(.*?)<\/section>/s)?.[1];
    assert.ok(grid, pathname);
    const ids = [...grid.matchAll(/data-feature="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(ids, Object.keys(screens));
    assert.match(grid, coachTitle);
    for (const [id, name] of Object.entries(screens)) {
      const card = grid.match(new RegExp(`data-feature="${id}">(.+?)</article>`, "s"))?.[1];
      assert.ok(card?.includes(name), `${pathname}: missing ${name}`);
      assert.match(card, /aria-haspopup="dialog"/);
      assert.match(card, /data-phone-model="iphone"/);
    }
    assert.equal((html.match(/class="feature-grid"/g) ?? []).length, 1);
  }));

  await Promise.all(Object.values(screens).map(async (name) => {
    const response = await render(`/media/${name}`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "image/webp");
  }));
});

test("shows the refreshed gallery and a localized coach-search card", async () => {
  const screens = {
    availability: ["tennect-gallery-availability-ios.webp", "gallery_01"],
    matches: ["tennect-gallery-match-ios.webp", "gallery_02"],
    courts: ["tennect-courts-search-v2.webp", "gallery_03"],
    coaches: ["tennect-coaches-search-v2.webp", "gallery_coach_search"],
    ranking: ["tennect-gallery-ranking-ios.webp", "gallery_04"],
    news: ["tennect-gallery-news-ios.webp", "gallery_05"],
  };
  const variants = [
    ["/players", "Find a coach"],
    ["/sr/igraci", "Pronađi trenera"],
    ["/ru/igroki", "Найдите тренера"],
  ];
  for (const [path, label] of variants) {
    const html = await htmlFor(path);
    const gallery = html.match(/<section class="app-gallery"[^>]*>(.*?)<\/section>/s)?.[1];
    assert.ok(gallery, path);
    assert.deepEqual(
      [...gallery.matchAll(/data-gallery-item="([^"]+)"/g)].map((match) => match[1]),
      Object.keys(screens),
    );
    assert.ok(gallery.includes(`<figcaption>${label}</figcaption>`));
    for (const [id, [name, analyticsId]] of Object.entries(screens)) {
      const item = gallery.match(new RegExp(`data-gallery-item="${id}">(.+?)</figure>`, "s"))?.[1];
      assert.ok(item?.includes(name), `${path}: ${name}`);
      assert.ok(item.includes(`data-analytics-content-id="${analyticsId}"`));
    }
  }
  await Promise.all(Object.values(screens).map(async ([name]) => {
    const response = await render(`/media/${name}`);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("content-type"), "image/webp");
  }));
});

test("localizes the detailed availability walkthrough", async () => {
  const [english, serbian, russian] = await Promise.all([
    htmlFor("/players"),
    htmlFor("/sr/igraci"),
    htmlFor("/ru/igroki"),
  ]);

  assert.equal((english.match(/aria-haspopup="dialog"/g) ?? []).length, 10);
  assert.match(english, /Tap Morning, Afternoon or Evening/);
  assert.match(serbian, /Dodirni period Jutro, Popodne ili Veče/);
  assert.match(russian, /Нажмите «Утро», «День» или «Вечер»/);
  assert.match(english, /Choose who sees your availability/);
  assert.match(serbian, /Odredi ko vidi tvoju dostupnost/);
  assert.match(russian, /Выберите, кто видит вашу доступность/);
  assert.match(english, /Next instruction/);
  assert.match(serbian, /Sledeće uputstvo/);
  assert.match(russian, /Следующая инструкция/);
});

test("supports carousel controls, keyboard navigation and touch swipes", async () => {
  const dialogSource = await readFile(
    new URL("app/components/ShowcaseDialog.tsx", projectRoot),
    "utf8",
  );

  assert.match(dialogSource, /onTouchStart=\{handleTouchStart\}/);
  assert.match(dialogSource, /onTouchEnd=\{handleTouchEnd\}/);
  assert.match(dialogSource, /event\.key === "ArrowLeft"/);
  assert.match(dialogSource, /event\.key === "ArrowRight"/);
  assert.match(dialogSource, /aria-live="polite"/);

  const css = await readFile(new URL("app/globals.css", projectRoot), "utf8");
  const navigationRule =
    css.match(/\.showcase-dialog-slider-nav\s*\{([^}]*)\}/)?.[1] ?? "";
  assert.match(navigationRule, /bottom:\s*20px/);
  assert.match(navigationRule, /background:\s*rgba\(/);
  assert.match(navigationRule, /left:\s*50%/);
});

test("renders analytics markers for feature and download interactions", async () => {
  const [html, players] = await Promise.all([htmlFor("/"), htmlFor("/players")]);
  const analyticsSource = await readFile(
    new URL("app/components/GoogleAnalytics.tsx", projectRoot),
    "utf8",
  );

  assert.equal(
    (players.match(/data-analytics-event="select_content"/g) ?? []).length,
    10,
  );
  for (const id of ["feature_01", "feature_02", "feature_03", "feature_coach_search"]) {
    assert.ok(players.includes(`data-analytics-content-id="${id}"`));
  }
  assert.equal((html.match(/data-analytics-content-type="audience"/g) ?? []).length, 2);
  assert.equal(
    (html.match(/data-analytics-event="app_download_click"/g) ?? []).length,
    4,
  );
  assert.match(html, /data-analytics-store="google_play"/);
  assert.equal((html.match(/data-analytics-store="smart_link"/g) ?? []).length, 2);
  assert.equal(
    (html.match(/href="https:\/\/onelink\.to\/t6wzpr"/g) ?? []).length,
    2,
  );
  assert.match(
    html,
    /play\.google\.com\/store\/apps\/details\?id=com\.gappcode\.tennect/,
  );
  assert.match(analyticsSource, /G-L434P285VX/);
  assert.match(analyticsSource, /tennect-analytics-consent/);
  assert.match(analyticsSource, /analytics_storage/);
  assert.match(analyticsSource, /dataLayer\?\.(?:push)\(arguments\)/);
  assert.match(analyticsSource, /send_page_view: true/);
  assert.doesNotMatch(analyticsSource, /analytics-settings/);
});

test("keeps the community map and menu link hidden until rollout", async () => {
  for (const path of ["/", "/sr", "/ru", ...audiencePaths]) {
    const html = await htmlFor(path);
    assert.doesNotMatch(html, /id="community"|href="[^"]*#community"|data-analytics-placement="community_map"/);
  }
  const mapSource = await readFile(
    new URL("app/components/CommunityMap.tsx", projectRoot),
    "utf8",
  );

  assert.match(mapSource, /aria-pressed=/);
  assert.match(mapSource, /aria-live="polite"/);
  assert.match(mapSource, /type="button"/);
});

test("centers every shared showcase dialog in the viewport", async () => {
  const css = await readFile(new URL("app/globals.css", projectRoot), "utf8");
  const dialogRule = css.match(/\.showcase-dialog\s*\{([^}]*)\}/)?.[1] ?? "";

  assert.match(dialogRule, /position:\s*fixed/);
  assert.match(dialogRule, /left:\s*50%/);
  assert.match(dialogRule, /top:\s*50%/);
  assert.match(dialogRule, /transform:\s*translate\(-50%,\s*-50%\)/);
});

test("keeps desktop header controls at the same height", async () => {
  const css = await readFile(new URL("app/globals.css", projectRoot), "utf8");
  const downloadRule = css.match(/\.header-cta\s*\{([^}]*)\}/)?.[1] ?? "";
  const languageRule =
    css.match(/\.language-switcher summary\s*\{([^}]*)\}/)?.[1] ?? "";

  assert.match(downloadRule, /height:\s*46px/);
  assert.match(downloadRule, /min-width:\s*184px/);
  assert.match(languageRule, /min-height:\s*46px/);
});

test("uses only the standard Next.js runtime", async () => {
  const packageJson = JSON.parse(
    await readFile(new URL("package.json", projectRoot), "utf8"),
  );
  const installedPackages = {
    ...packageJson.dependencies,
    ...packageJson.devDependencies,
  };

  assert.equal(packageJson.scripts.dev, "next dev");
  assert.equal(packageJson.scripts.build, "next build");
  assert.equal(packageJson.scripts.start, "next start");
  for (const packageName of [
    "vinext",
    "vite",
    "wrangler",
    "@cloudflare/vite-plugin",
    "drizzle-orm",
    "drizzle-kit",
  ]) {
    assert.equal(installedPackages[packageName], undefined);
  }
});
