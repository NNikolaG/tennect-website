import type { Audience } from "../audience-paths";
import { getContent, type Locale } from "../i18n";
import { ActionIcon } from "./ActionIcon";

type QuestionPage = "home" | Audience;

export function questionsFor(locale: Locale, page: QuestionPage) {
  return getContent(locale).faq.items.filter((item) => item.page === page);
}

export function Questions({ locale, page }: { locale: Locale; page: QuestionPage }) {
  const { faq } = getContent(locale);
  const home = page === "home";
  const questionHref = `mailto:tennect@outlook.com?subject=${encodeURIComponent(`Tennect — ${faq.ask}`)}`;

  return (
    <section className={home ? "faq" : "faq faq-compact"} id="faq" aria-labelledby="faq-heading">
      <div className="faq-heading">
        {home && <p className="section-kicker">{faq.kicker}</p>}
        <h2 id="faq-heading">{home ? faq.title : faq.kicker}</h2>
        {home && <a href={questionHref}>{faq.ask} <ActionIcon name="email" /></a>}
      </div>
      <div className="faq-list">
        {questionsFor(locale, page).map((item, index) => (
          <details key={item.question}>
            <summary>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.question}
              <b aria-hidden="true">+</b>
            </summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
