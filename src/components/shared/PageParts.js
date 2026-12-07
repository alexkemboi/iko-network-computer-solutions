import React from "react";
import { FaChevronRight } from "react-icons/fa";
import { useOrder } from "../../commerce/OrderContext";

/** Text with "[anchor](/internal/path)" links, as used in the content modules. */
export const RichText = ({ text }) => {
  const parts = [];
  const pattern = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
  let last = 0;
  let match;
  while ((match = pattern.exec(text))) {
    if (match.index > last) parts.push(text.slice(last, match.index));
    parts.push(
      <a key={match.index} href={match[2]}>
        {match[1]}
      </a>
    );
    last = pattern.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>{parts}</>;
};

/** Visible breadcrumb trail (mirrors the BreadcrumbList structured data). */
export const Breadcrumbs = ({ crumbs }) => {
  if (!crumbs || crumbs.length < 2) return null;
  return (
    <nav className="ix-breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          return (
            <li key={c.path}>
              {last ? <span aria-current="page">{c.name}</span> : <a href={c.path}>{c.name}</a>}
              {!last && <FaChevronRight aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

/**
 * "Request IT Consultation" style call to action: jumps to the contact form with
 * the enquiry pre-selected. Works as a plain #contact link without JavaScript.
 */
export const ConsultCta = ({ enquiry = "IT Consultation", className = "ix-btn ix-btn--primary", children, cta }) => {
  const { enquire } = useOrder();
  return (
    <a
      href="#contact"
      className={className}
      data-cta={cta || enquiry}
      onClick={(e) => {
        e.preventDefault();
        enquire({ name: enquiry });
        if (window.history && window.history.replaceState) window.history.replaceState(null, "", "#contact");
      }}
    >
      {children}
    </a>
  );
};
