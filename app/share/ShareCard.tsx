import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import type { SitePage } from "../audience-paths";
import type { Locale } from "../i18n";
import { audienceContent } from "../i18n/audience-content";
import { tennisGuidesContent } from "../i18n/tennis-guides";
import { getShareImage, shareSize } from "../seo";
import { guideTopics, isGuideId } from "../tennis-guides";

const palette = {
  forest: ["#08271f", "#fbfaf6", "#ad4f2f"],
  lime: ["#caf551", "#0b2f25", "#123f31"],
  clay: ["#ad4f2f", "#fbfaf6", "#08271f"],
  cream: ["#f4eddf", "#0b2f25", "#ad4f2f"],
} as const;

function cardTheme(locale: Locale, page: SitePage) {
  const { home, pages } = audienceContent[locale];
  const { library } = tennisGuidesContent[locale];
  if (page === "home") return { label: home.about.title, colors: palette.forest };
  if (page === "guides") return { label: home.community, colors: palette.cream };
  if (isGuideId(page)) return { label: library.heading, colors: palette[guideTopics[page].tone] };
  const tones = { players: "lime", training: "clay", coaches: "forest" } as const;
  return { label: pages[page].label, colors: palette[tones[page]] };
}

async function loadAssets(locale: Locale) {
  const subsets = locale === "en" ? ["latin"] : ["latin", locale === "ru" ? "cyrillic" : "latin-ext"];
  const files = path.join(process.cwd(), "node_modules/@fontsource/roboto-condensed/files");
  try {
    const [icon, ...fonts] = await Promise.all([
      readFile(path.join(process.cwd(), "public/media/tennect-icon.png")),
      ...subsets.map(subset => readFile(path.join(files, `roboto-condensed-${subset}-700-normal.woff`))),
    ]);
    return {
      icon: `data:image/png;base64,${icon.toString("base64")}`,
      fonts: fonts.map((data, i) => ({ name: subsets[i], data, weight: 700 as const })),
    };
  } catch (cause) {
    throw new Error(`Could not load Tennect share assets for ${locale}`, { cause });
  }
}

export async function renderShareCard(locale: Locale, page: SitePage) {
  const { icon, fonts } = await loadAssets(locale);
  const { label, colors: [background, color, accent] } = cardTheme(locale, page);
  const title = getShareImage(locale, page).alt.toUpperCase();
  const fontSize = title.length > 49 ? 66 : title.length > 36 ? 76 : 88;
  return new ImageResponse(
    <div style={{
      ...shareSize, display: "flex", flexDirection: "column", background, color,
      padding: "60px 68px", fontWeight: 700, fontFamily: fonts.map(font => font.name).join(", "),
    }}>
      <svg width="440" height="630" viewBox="0 0 440 630" style={{ position: "absolute", right: 0, top: 0 }}>
        <g transform="rotate(14 300 315)">
          <rect x="110" y="-140" width="500" height="950" fill={accent} />
          <path d="M150 -110V810 M210 -110V810 M150 64H550 M210 246H590 M210 420H590 M410 64V246" stroke="white" strokeWidth="4" strokeOpacity=".55" fill="none" />
        </g>
        <circle cx="262" cy="343" r="132" fill="#08271f" opacity=".2" />
        <circle cx="250" cy="317" r="132" fill="#caf551" />
        <path d="M121 346Q265 340 269 187 M379 288Q235 294 231 447" stroke="#fbfaf6" strokeWidth="11" fill="none" />
      </svg>
      <div style={{ display: "flex", alignItems: "center", fontSize: 46, letterSpacing: -1 }}>
        {/* Satori renders a local data URI into the static PNG at build time. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icon} width={76} height={76} alt="" style={{ borderRadius: 38, marginRight: 16 }} />
        Tennect
      </div>
      <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center", width: 740 }}>
        <div style={{ fontSize: 25, letterSpacing: 2, marginBottom: 20 }}>{label.toUpperCase()}</div>
        <div style={{ fontSize, lineHeight: 1.02, letterSpacing: -2 }}>{title}</div>
      </div>
    </div>,
    { ...shareSize, fonts },
  );
}
