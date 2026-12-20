"use client";

import { useEffect, useSyncExternalStore } from "react";
import { analyticsClick, analyticsPage } from "../analytics";
import { getPrivacyPolicyUrl } from "../legal-links";

const measurementId =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "G-L434P285VX";
const consentStorageKey = "tennect-analytics-consent";
const consentChangeEvent = "tennect-analytics-consent-change";
const googleTagScriptId = "tennect-google-analytics";

type ConsentChoice = "granted" | "denied";
type GtagArguments = [command: string, ...values: unknown[]];

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: GtagArguments) => void;
    tennectAnalyticsConsent?: ConsentChoice;
    tennectAnalyticsInitialized?: boolean;
  }
}

const consentCopy = {
  en: {
    title: "Help us improve Tennect",
    body: "With your permission, we use Google Analytics to understand visits and which features people explore. We do not send your Tennect account, profile, or message data to Analytics.",
    accept: "Allow analytics",
    decline: "Decline",
    privacy: "Privacy policy",
  },
  sr: {
    title: "Pomozi nam da unapredimo Tennect",
    body: "Uz tvoju dozvolu, Google Analytics koristimo da razumemo posete i koje funkcije korisnici istražuju. Analytics-u ne šaljemo podatke iz tvog Tennect naloga, profila ili poruka.",
    accept: "Dozvoli analitiku",
    decline: "Odbij",
    privacy: "Politika privatnosti",
  },
  ru: {
    title: "Помогите нам улучшить Tennect",
    body: "С вашего разрешения Google Analytics помогает нам понимать посещаемость и интерес к функциям. Мы не передаём в Analytics данные вашей учётной записи Tennect, профиля или сообщений.",
    accept: "Разрешить аналитику",
    decline: "Отклонить",
    privacy: "Политика конфиденциальности",
  },
} as const;

function localeKey(lang: string) {
  if (lang.startsWith("sr")) return "sr";
  if (lang.startsWith("ru")) return "ru";
  return "en";
}

function consentParams(choice: ConsentChoice) {
  return {
    analytics_storage: choice,
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };
}

function readConsentChoice(): ConsentChoice | null {
  if (typeof window === "undefined") return null;

  try {
    const storedChoice = window.localStorage.getItem(consentStorageKey);
    if (storedChoice === "granted" || storedChoice === "denied") {
      return storedChoice;
    }
  } catch {
    return window.tennectAnalyticsConsent ?? null;
  }
  return window.tennectAnalyticsConsent ?? null;
}

function subscribeToConsent(onStoreChange: () => void) {
  window.addEventListener(consentChangeEvent, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(consentChangeEvent, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

function loadGoogleTag() {
  if (document.getElementById(googleTagScriptId)) return;

  try {
    const script = document.createElement("script");
    script.id = googleTagScriptId;
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    script.addEventListener(
      "error",
      () => {
        script.remove();
        window.tennectAnalyticsInitialized = false;
      },
      { once: true },
    );
    document.head.appendChild(script);
  } catch {
    window.tennectAnalyticsInitialized = false;
  }
}

function sendTag(...args: GtagArguments) {
  try {
    window.gtag?.(...args);
  } catch {
    // A blocked or unavailable Analytics provider must not interrupt the site.
  }
}

export function GoogleAnalytics({ lang }: { lang: string }) {
  const choice = useSyncExternalStore(
    subscribeToConsent,
    readConsentChoice,
    () => null,
  );
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const locale = localeKey(lang);
  const copy = consentCopy[locale];
  const privacyHref = getPrivacyPolicyUrl(lang);

  useEffect(() => {
    if (choice !== "granted") {
      if (window.tennectAnalyticsInitialized) {
        sendTag("consent", "update", consentParams("denied"));
      }
      return;
    }
    const page = analyticsPage(
      locale,
      document.querySelector<HTMLElement>("[data-analytics-page]")?.dataset,
      document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? "",
      document.referrer,
    );
    if (!page) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtag(...args: GtagArguments) {
        void args;
        // Google gtag.js expects the function's Arguments object in dataLayer.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer?.push(arguments);
      };
    if (window.tennectAnalyticsInitialized) {
      sendTag("consent", "update", consentParams("granted"));
    } else {
      sendTag("consent", "default", consentParams("granted"));
      sendTag("js", new Date());
      sendTag("config", measurementId, {
        ...page,
        anonymize_ip: true,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        send_page_view: true,
      });
      window.tennectAnalyticsInitialized = true;
      loadGoogleTag();
    }

    const handleTrackedClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const target = event.target.closest<HTMLElement>(
        "[data-analytics-event]",
      );
      if (!target?.dataset.analyticsEvent || readConsentChoice() !== "granted") return;
      const href = target instanceof HTMLAnchorElement ? target.href : undefined;
      sendTag("event", target.dataset.analyticsEvent, analyticsClick(page, target.dataset, href));
    };

    document.addEventListener("click", handleTrackedClick);
    return () => document.removeEventListener("click", handleTrackedClick);
  }, [choice, locale]);

  function saveChoice(nextChoice: ConsentChoice) {
    try {
      window.localStorage.setItem(consentStorageKey, nextChoice);
    } catch {
      // Keep the choice in memory when browser storage is unavailable.
    }
    window.tennectAnalyticsConsent = nextChoice;
    window.dispatchEvent(new Event(consentChangeEvent));
  }

  return (
    <>
      {hydrated && choice === null ? (
        <aside
          className="analytics-consent"
          aria-labelledby="analytics-consent-title"
        >
          <h2 id="analytics-consent-title">{copy.title}</h2>
          <p>{copy.body}</p>
          <a href={privacyHref} target="_blank" rel="noreferrer">
            {copy.privacy}
          </a>
          <div>
            <button type="button" onClick={() => saveChoice("denied")}>
              {copy.decline}
            </button>
            <button
              className="analytics-consent-accept"
              type="button"
              onClick={() => saveChoice("granted")}
            >
              {copy.accept}
            </button>
          </div>
        </aside>
      ) : null}
    </>
  );
}
