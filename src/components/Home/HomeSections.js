import React from "react";
import {
  FaArrowRight,
  FaBuilding,
  FaChalkboardTeacher,
  FaHandHoldingUsd,
  FaHandsHelping,
  FaHome,
  FaLayerGroup,
  FaMapMarkerAlt,
  FaMobileAlt,
  FaShoppingCart,
  FaTools,
  FaWifi,
} from "react-icons/fa";
import { SERVICES } from "../../content/services";
import { ARTICLES } from "../../content/articles";
import { ServiceCards } from "../Services/ServicesHub";
import { ArticleCards } from "../Insights/InsightsIndex";
import { ConsultCta } from "../shared/PageParts";

// Sectors we have shipped systems for (see the portfolio) plus the organisations we advise.
const INDUSTRIES = [
  { icon: FaChalkboardTeacher, name: "Education", text: "School management, fees with M-Pesa, exams and timetabling." },
  { icon: FaHome, name: "Real Estate", text: "Property, tenancy, rent collection and maintenance systems." },
  { icon: FaHandHoldingUsd, name: "Financial Services & SACCOs", text: "Loan processing, repayment schedules and member records." },
  { icon: FaShoppingCart, name: "Retail & Distribution", text: "Multi-branch point of sale, inventory and reporting." },
  { icon: FaWifi, name: "Internet Service Providers", text: "Subscriber billing, online payments and invoicing." },
  { icon: FaBuilding, name: "SMEs, NGOs & Institutions", text: "Business systems, websites, IT infrastructure and support." },
];

const DIFFERENTIATORS = [
  { icon: FaMapMarkerAlt, title: "Local team, regional outlook", text: "A Nairobi-based team that understands how businesses in Kenya and East Africa operate — and is available when you need us." },
  { icon: FaMobileAlt, title: "Built for how Kenya pays and communicates", text: "Hands-on experience integrating Safaricom M-Pesa (Daraja) payments and Africa's Talking SMS into business systems." },
  { icon: FaLayerGroup, title: "Proven products in production", text: "Our school, property, lending, point of sale and ISP billing platforms run live for clients today." },
  { icon: FaTools, title: "Strategy to support, end to end", text: "Consulting, software development, cloud hosting, IT infrastructure and ongoing support from one accountable partner." },
  { icon: FaHandsHelping, title: "Practical and transparent", text: "Clear scope, regular demos and plain-language advice — we recommend off-the-shelf tools when they fit better than custom code." },
];

const STEPS = [
  { title: "Discover", text: "We learn how your organisation works, what slows it down and what success looks like." },
  { title: "Design", text: "We recommend a solution, agree scope, milestones and costs, and design the system with your team." },
  { title: "Build & integrate", text: "We develop in short iterations, integrate payments, SMS and existing tools, and test with real users." },
  { title: "Launch & support", text: "We deploy, train your staff and keep systems secure, backed up and improving." },
];

const HomeSections = () => (
  <>
    <section className="ix-section ix-section--alt pg-section" id="services">
      <div className="ix-container">
        <div className="home-intro">
          <span className="ix-eyebrow">IT CONSULTANCY &amp; SOFTWARE DEVELOPMENT</span>
          <h2 className="pg-h2">IT services that help Kenyan businesses run better</h2>
          <p className="pg-section__lead">
            IKONEX Systems is an IT consultancy and software development company in Nairobi. We advise on technology,
            build custom software and enterprise applications, implement ERP and business systems, and keep your cloud
            and IT infrastructure running — so your team can focus on growth.
          </p>
        </div>
        <ServiceCards services={SERVICES} />
        <div className="home-intro__more">
          <a className="ix-btn ix-btn--outline" href="/services">
            Explore all IT services <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>

    <section className="ix-section pg-section">
      <div className="ix-container">
        <h2 className="pg-h2">Industries we serve</h2>
        <p className="pg-section__lead">
          We build and support systems for organisations across Kenya — many of them running on our own platforms today.
        </p>
        <ul className="pg-grid pg-grid--3">
          {INDUSTRIES.map(({ icon: Icon, name, text }) => (
            <li key={name} className="ix-card pg-tile pg-tile--icon">
              <span className="ix-icon ix-icon--soft">
                <Icon aria-hidden="true" />
              </span>
              <h3 className="pg-tile__title">{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>

    <section className="ix-section ix-section--alt pg-section">
      <div className="ix-container pg-split">
        <div>
          <h2 className="pg-h2">Why organisations choose IKONEX</h2>
          <ul className="pg-features">
            {DIFFERENTIATORS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <span className="ix-icon ix-icon--soft">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <h3 className="pg-tile__title">{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="pg-h2">How we work</h2>
          <ol className="pg-steps">
            {STEPS.map((s) => (
              <li key={s.title}>
                <h3 className="pg-tile__title">{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="pg-cta pg-cta--compact">
            <p>Not sure where to start? A short consultation will clarify your options.</p>
            <ConsultCta cta="home-process">
              Request IT Consultation <FaArrowRight aria-hidden="true" />
            </ConsultCta>
          </div>
        </div>
      </div>
    </section>

    <section className="ix-section pg-section">
      <div className="ix-container">
        <h2 className="pg-h2">Latest insights</h2>
        <p className="pg-section__lead">Practical guidance for business leaders planning their next technology investment.</p>
        <ArticleCards articles={ARTICLES.slice(0, 3)} headingLevel={3} />
        <div className="home-intro__more">
          <a className="ix-btn ix-btn--outline" href="/insights">
            View all insights <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  </>
);

export default HomeSections;
