"use client";

import { useState } from "react";
import {
  communityCountries,
  type CommunityCityId,
} from "../community-locations";
import type { Locale, SiteContent } from "../i18n";
import { ActionIcon } from "./ActionIcon";
import styles from "./CommunityMap.module.css";

type Props = {
  content: SiteContent["community"];
  downloadUrl: string;
  locale: Locale;
};
type City = { id: CommunityCityId; x: number; y: number };

const cityCount = communityCountries.reduce(
  (total, country) => total + country.cities.length,
  0,
);
const stats = [
  { value: "80+", label: "players" },
  { value: String(cityCount), label: "cities" },
  { value: "1", label: "community" },
] as const;

export function CommunityMap({ content, downloadUrl, locale }: Props) {
  const [selectedCity, setSelectedCity] = useState<CommunityCityId>("belgrade");
  const cities = communityCountries.reduce<City[]>((allCities, country) => {
    country.cities.forEach((city) => allCities.push(city));
    return allCities;
  }, []);
  cities.sort((first, second) =>
    content.cityNames[first.id].localeCompare(
      content.cityNames[second.id],
      locale,
    ),
  );

  function selectCity(city: CommunityCityId) {
    setSelectedCity(city);
  }

  return (
    <section id="community" className={styles.section} aria-labelledby="community-title">
      <div className={styles.heading}>
        <p className="section-kicker">{content.kicker}</p>
        <h2 id="community-title">{content.title}</h2>
        <p>{content.copy}</p>
      </div>

      <div className={styles.layout}>
        <div className={styles.mapPanel}>
          <div className={styles.map}>
            <svg viewBox="0 0 680 430" aria-label={content.mapLabel} role="img">
              {communityCountries.map((country) => (
                <path d={country.path} key={country.id} />
              ))}
            </svg>
            {communityCountries.flatMap((country) =>
              country.cities.map((city) => (
                <button
                  aria-label={content.cityNames[city.id]}
                  className={`${styles.marker} ${selectedCity === city.id ? styles.markerActive : ""}`}
                  key={city.id}
                  onClick={() => selectCity(city.id)}
                  style={{ left: `${(city.x / 680) * 100}%`, top: `${(city.y / 430) * 100}%` }}
                  title={content.cityNames[city.id]}
                  type="button"
                />
              )),
            )}
          </div>
          <div className={styles.selectedCity} aria-live="polite">
            <span>{content.activeCity}</span>
            <strong>{content.cityNames[selectedCity]}</strong>
          </div>
        </div>

        <div className={styles.details}>
          <div className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{content.statLabels[stat.label]}</span>
              </div>
            ))}
          </div>

          <div className={styles.cityList} aria-label={content.cityListLabel}>
            {cities.map((city) => (
              <button
                aria-pressed={selectedCity === city.id}
                key={city.id}
                onClick={() => selectCity(city.id)}
                type="button"
              >
                {content.cityNames[city.id]}
              </button>
            ))}
          </div>

          <a
            className={styles.cta}
            data-analytics-event="app_download_click"
            data-analytics-locale={locale}
            data-analytics-placement="community_map"
            data-analytics-store="smart_link"
            href={downloadUrl}
            rel="noreferrer"
            target="_blank"
          >
            {content.cta} <ActionIcon badge name="download" />
          </a>
        </div>
      </div>
    </section>
  );
}
