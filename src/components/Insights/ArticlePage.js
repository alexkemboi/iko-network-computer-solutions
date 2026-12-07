import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { ARTICLES } from "../../content/articles";
import { SERVICES } from "../../content/services";
import { Breadcrumbs, ConsultCta, RichText } from "../shared/PageParts";
import { ServiceCards } from "../Services/ServicesHub";
import { ArticleCards, formatDate } from "./InsightsIndex";

const Block = ({ block }) => {
  switch (block.type) {
    case "h2":
      return <h2>{block.text}</h2>;
    case "h3":
      return <h3>{block.text}</h3>;
    case "ul":
    case "ol": {
      const List = block.type;
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </List>
      );
    }
    default:
      return (
        <p>
          <RichText text={block.text} />
        </p>
      );
  }
};

const ArticlePage = ({ article }) => {
  const services = (article.services || []).map((slug) => SERVICES.find((s) => s.slug === slug)).filter(Boolean);
  const more = ARTICLES.filter((a) => a.slug !== article.slug)
    .sort((a, b) => (b.services || []).filter((s) => (article.services || []).includes(s)).length - (a.services || []).filter((s) => (article.services || []).includes(s)).length)
    .slice(0, 3);

  return (
    <>
      <article className="ix-section pg-hero art-page">
        <div className="ix-container pg-narrow">
          <Breadcrumbs
            crumbs={[
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              { name: article.title, path: `/insights/${article.slug}` },
            ]}
          />
          <header className="art-header">
            <span className="ix-eyebrow">{article.category}</span>
            <h1 className="pg-hero__title">{article.title}</h1>
            <p className="art-meta">
              By IKONEX Systems · <time dateTime={article.datePublished}>{formatDate(article.datePublished)}</time> ·{" "}
              {article.readingMinutes} min read
            </p>
          </header>
          <div className="pg-prose art-body">
            {article.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
          </div>
          <div className="pg-cta">
            <div>
              <h2 className="pg-h3">Need advice for your organisation?</h2>
              <p>Talk to our Nairobi team about your systems, processes and plans.</p>
            </div>
            <ConsultCta cta={`article:${article.slug}`}>
              Request IT Consultation <FaArrowRight aria-hidden="true" />
            </ConsultCta>
          </div>
        </div>
      </article>

      <section className="ix-section ix-section--alt pg-section">
        <div className="ix-container">
          {services.length > 0 && (
            <>
              <h2 className="pg-h2">Related services</h2>
              <ServiceCards services={services} />
            </>
          )}
          <h2 className="pg-h2 pg-related__title">More insights</h2>
          <ArticleCards articles={more} headingLevel={3} />
        </div>
      </section>
    </>
  );
};

export default ArticlePage;
