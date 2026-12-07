import React from "react";
import { FaArrowRight, FaCheckCircle, FaExclamationCircle, FaPhoneAlt } from "react-icons/fa";
import { SERVICES } from "../../content/services";
import { ARTICLES } from "../../content/articles";
import { SITE } from "../../seo/site";
import { Breadcrumbs, ConsultCta, RichText } from "../shared/PageParts";
import { ServiceCards } from "./ServicesHub";
import { serviceIcon } from "./serviceIcons";

const ServicePage = ({ service }) => {
  const Icon = serviceIcon(service.icon);
  const related = (service.related || []).map((slug) => SERVICES.find((s) => s.slug === slug)).filter(Boolean);
  const articles = (service.articles || []).map((slug) => ARTICLES.find((a) => a.slug === slug)).filter(Boolean);
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: service.name, path: `/services/${service.slug}` },
  ];

  return (
    <article className="svc-page">
      <section className="ix-section pg-hero">
        <div className="ix-container">
          <Breadcrumbs crumbs={crumbs} />
          <span className="ix-eyebrow">
            <span className="ix-eyebrow__icon" aria-hidden="true">
              <Icon />
            </span>
            {service.name}
          </span>
          <h1 className="pg-hero__title">{service.h1}</h1>
          <p className="pg-hero__lead">{service.intro}</p>
          <div className="pg-hero__actions">
            <ConsultCta enquiry={service.name} cta={`service-hero:${service.slug}`}>
              Request IT Consultation <FaArrowRight aria-hidden="true" />
            </ConsultCta>
            <a className="ix-btn ix-btn--ghost" href={`tel:${SITE.phone}`}>
              <FaPhoneAlt aria-hidden="true" /> Call {SITE.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      <section className="ix-section ix-section--alt pg-section">
        <div className="ix-container pg-split">
          <div className="pg-prose">
            <h2 className="pg-h2">Overview</h2>
            {service.overview.map((p, i) => (
              <p key={i}>
                <RichText text={p} />
              </p>
            ))}
          </div>
          <aside className="ix-card pg-aside" aria-labelledby="challenges-title">
            <h2 id="challenges-title" className="pg-h3">Business challenges we solve</h2>
            <ul className="pg-checklist pg-checklist--warn">
              {service.challenges.map((c) => (
                <li key={c}>
                  <FaExclamationCircle aria-hidden="true" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="ix-section pg-section">
        <div className="ix-container">
          <h2 className="pg-h2">What we deliver</h2>
          <ul className="pg-grid">
            {service.solutions.map((s) => (
              <li key={s.title} className="ix-card pg-tile">
                <h3 className="pg-tile__title">{s.title}</h3>
                <p>
                  <RichText text={s.text} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ix-section ix-section--alt pg-section">
        <div className="ix-container pg-split">
          <div>
            <h2 className="pg-h2">Key benefits</h2>
            <ul className="pg-checklist">
              {service.benefits.map((b) => (
                <li key={b.title}>
                  <FaCheckCircle aria-hidden="true" />
                  <span>
                    <strong>{b.title}.</strong> {b.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            {service.technologies && service.technologies.length > 0 && (
              <>
                <h2 className="pg-h3">Technologies we use</h2>
                <ul className="pg-chips">
                  {service.technologies.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </>
            )}
            {service.industries && service.industries.length > 0 && (
              <>
                <h2 className="pg-h3">Industries we serve</h2>
                <ul className="pg-chips">
                  {service.industries.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      {service.faqs && service.faqs.length > 0 && (
        <section className="ix-section pg-section">
          <div className="ix-container pg-narrow">
            <h2 className="pg-h2">Frequently asked questions</h2>
            <div className="pg-faq">
              {service.faqs.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>
                    <h3>{f.q}</h3>
                  </summary>
                  <p>
                    <RichText text={f.a} />
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="ix-section ix-section--alt pg-section">
        <div className="ix-container">
          <div className="pg-cta">
            <div>
              <h2 className="pg-h3">Talk to us about {service.name.toLowerCase()}</h2>
              <p>Tell us where you are today and what you need. We'll recommend a practical next step — no obligation.</p>
            </div>
            <ConsultCta enquiry={service.name} cta={`service-footer:${service.slug}`}>
              Request IT Consultation <FaArrowRight aria-hidden="true" />
            </ConsultCta>
          </div>

          {related.length > 0 && (
            <>
              <h2 className="pg-h2 pg-related__title">Related services</h2>
              <ServiceCards services={related} />
            </>
          )}

          {articles.length > 0 && (
            <>
              <h2 className="pg-h2 pg-related__title">Related insights</h2>
              <ul className="pg-links">
                {articles.map((a) => (
                  <li key={a.slug}>
                    <a href={`/insights/${a.slug}`}>
                      {a.title} <FaArrowRight aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </section>
    </article>
  );
};

export default ServicePage;
