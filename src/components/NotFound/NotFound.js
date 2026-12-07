import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { ServiceCards } from "../Services/ServicesHub";
import { SERVICES } from "../../content/services";

const NotFound = () => (
  <section className="ix-section pg-hero">
    <div className="ix-container">
      <span className="ix-eyebrow">404</span>
      <h1 className="pg-hero__title">Page not found</h1>
      <p className="pg-hero__lead">
        The page you were looking for doesn't exist or has moved. These links may help.
      </p>
      <div className="pg-hero__actions">
        <a className="ix-btn ix-btn--primary" href="/">
          Go to the homepage <FaArrowRight aria-hidden="true" />
        </a>
        <a className="ix-btn ix-btn--ghost" href="/services">
          Browse IT services
        </a>
      </div>
      <h2 className="pg-h2 pg-related__title">Popular services</h2>
      <ServiceCards services={SERVICES.slice(0, 3)} />
    </div>
  </section>
);

export default NotFound;
