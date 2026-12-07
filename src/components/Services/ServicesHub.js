import React from "react";
import { FaArrowRight, FaPhoneAlt } from "react-icons/fa";
import { SERVICES } from "../../content/services";
import { SITE } from "../../seo/site";
import { Breadcrumbs, ConsultCta } from "../shared/PageParts";
import { serviceIcon } from "./serviceIcons";

export const ServiceCards = ({ services = SERVICES, headingLevel = 3 }) => {
  const Heading = `h${headingLevel}`;
  return (
    <ul className="svc-cards">
      {services.map((s) => {
        const Icon = serviceIcon(s.icon);
        return (
          <li key={s.slug}>
            <a className="ix-card svc-card" href={`/services/${s.slug}`}>
              <span className="ix-icon ix-icon--soft svc-card__icon">
                <Icon aria-hidden="true" />
              </span>
              <Heading className="svc-card__title">{s.name}</Heading>
              <p className="svc-card__text">{s.tagline}</p>
              <span className="svc-card__link">
                Learn more <span className="ix-sr-only">about {s.name}</span>
                <FaArrowRight aria-hidden="true" />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
};

const ServicesHub = () => (
  <>
    <section className="ix-section pg-hero">
      <div className="ix-container">
        <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
        <span className="ix-eyebrow">IT SERVICES</span>
        <h1 className="pg-hero__title">IT Services &amp; Software Solutions in Kenya</h1>
        <p className="pg-hero__lead">
          From IT consultancy and custom software development to ERP, cloud, system integration and day-to-day IT
          support, IKONEX Systems helps organisations in Nairobi, across Kenya and East Africa plan, build and run the
          technology their business depends on.
        </p>
        <div className="pg-hero__actions">
          <ConsultCta cta="services-hub-hero">
            Request IT Consultation <FaArrowRight aria-hidden="true" />
          </ConsultCta>
          <a className="ix-btn ix-btn--ghost" href={`tel:${SITE.phone}`}>
            <FaPhoneAlt aria-hidden="true" /> {SITE.phoneDisplay}
          </a>
        </div>
      </div>
    </section>

    <section className="ix-section ix-section--alt pg-section">
      <div className="ix-container">
        <h2 className="pg-h2">Our IT consultancy and software development services</h2>
        <p className="pg-section__lead">
          Every engagement starts with understanding how your organisation works. Choose a service to see the problems
          it solves, what we deliver and answers to common questions.
        </p>
        <ServiceCards />
      </div>
    </section>

    <section className="ix-section pg-section">
      <div className="ix-container pg-prose">
        <h2 className="pg-h2">One technology partner, from strategy to support</h2>
        <p>
          Many organisations work with one vendor for software, another for hosting and a third for hardware and
          support — and end up coordinating them all. We cover the full lifecycle: advising on the right approach,
          designing and building systems, integrating them with M-Pesa, SMS and the tools you already use, deploying
          them to reliable cloud servers and supporting them after launch.
        </p>
        <p>
          Our own platforms — school management, property management, lending, point of sale and ISP billing systems —
          run in production for clients today. You can see live examples in our <a href="/portfolio">portfolio</a> and
          read practical guidance in our <a href="/insights">insights</a>.
        </p>
        <p>
          Looking for everyday cyber services, graphic design or printing? Visit{" "}
          <a href="/cyber-digital-services">cyber &amp; digital services</a>. For courses, see{" "}
          <a href="/training">software development training</a>.
        </p>
      </div>
    </section>
  </>
);

export default ServicesHub;
