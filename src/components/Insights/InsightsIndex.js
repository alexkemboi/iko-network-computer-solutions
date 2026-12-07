import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { ARTICLES } from "../../content/articles";
import { Breadcrumbs } from "../shared/PageParts";

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const ArticleCards = ({ articles = ARTICLES, headingLevel = 2 }) => {
  const Heading = `h${headingLevel}`;
  return (
    <ul className="ins-cards">
      {articles.map((a) => (
        <li key={a.slug}>
          <a className="ix-card ins-card" href={`/insights/${a.slug}`}>
            <span className="ix-card__eyebrow">{a.category}</span>
            <Heading className="ins-card__title">{a.title}</Heading>
            <p className="ins-card__text">{a.excerpt}</p>
            <span className="ins-card__meta">
              <time dateTime={a.datePublished}>{formatDate(a.datePublished)}</time> · {a.readingMinutes} min read
            </span>
            <span className="svc-card__link">
              Read article <FaArrowRight aria-hidden="true" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
};

const InsightsIndex = () => (
  <>
    <section className="ix-section pg-hero">
      <div className="ix-container">
        <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Insights", path: "/insights" }]} />
        <span className="ix-eyebrow">INSIGHTS</span>
        <h1 className="pg-hero__title">IT &amp; Software Insights for Kenyan Businesses</h1>
        <p className="pg-hero__lead">
          Practical, vendor-neutral guidance for business leaders on custom software, ERP, cloud, system integration,
          automation and digital transformation in Kenya and East Africa.
        </p>
      </div>
    </section>
    <section className="ix-section ix-section--alt pg-section">
      <div className="ix-container">
        <ArticleCards />
      </div>
    </section>
  </>
);

export default InsightsIndex;
