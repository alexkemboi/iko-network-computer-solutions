import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FaArrowRight, FaExternalLinkAlt, FaGlobe, FaCubes, FaShoppingCart, FaChevronLeft, FaChevronRight, FaCheck } from "react-icons/fa";
import { useOrder } from "../../commerce/OrderContext";
import SectionHeader from "../shared/SectionHeader";
import ikonexShot from "../../images/products/ikonex.webp";
import abraShot from "../../images/products/abra.webp";
import dssShot from "../../images/products/dss.webp";
import saipeiShot from "../../images/products/saipei.webp";
import baronShot from "../../images/products/baron.webp";
import electionsShot from "../../images/products/elections.webp";
import chessShot from "../../images/products/chess254.webp";
import beesmartShot from "../../images/products/beesmart.webp";

// The catalogue remains the single source of truth for the live product showcase,
// the portfolio page and the clients strip. A product either has its own live site
// (`url`/`image`/`client`) or is one platform deployed for several clients (`deployments`).
export const products = [
  { title: "IKONEX Systems", image: ikonexShot, category: "Business & Technology", description: "A corporate home for IKONEX services, solutions and technology capabilities.", url: "https://ikonexsystems.com", features: ["Company and service discovery", "Direct client enquiries", "Responsive corporate experience"] },
  { title: "Property Management System", category: "Real Estate", description: "A property and real estate platform for listings, tenancy, rent collection and maintenance.", features: ["Property listings and discovery", "Tenant management", "Rent collection and billing", "Lease tracking", "Maintenance requests", "Financial reports"],
    deployments: [{ client: "Abra Home Realty", url: "https://www.abrahomereality.com", image: abraShot }] },
  { title: "Shylock Lending System", category: "Payments & Finance", description: "Loan management workflows for processing applications and tracking repayments.", features: ["Loan processing", "Repayment scheduling", "Customer loan tracking", "Interest calculation", "Financial insights"],
    deployments: [{ client: "DSS (Don't Stuck Solutions)", url: "https://dss.ikonexsystems.com", image: dssShot }] },
  { title: "Point Of Sale System", category: "Retail & Payments", description: "A configurable retail system for managing sales, inventory and business reporting.", features: ["Sales and inventory", "Barcode scanning", "Multi-branch support", "Customer purchase tracking", "Business reporting"],
    deployments: [{ client: "Saipei Foods Limited", url: "https://saipeipos.ikonexsystems.com", image: saipeiShot }] },
  { title: "Baron Auto Valuers", client: "Baron Auto Valuers", image: baronShot, category: "Automotive", description: "A focused digital presence for professional motor vehicle valuation services.", url: "https://baron.ikonexsystems.com", features: ["Valuation service information", "Client enquiries", "Professional online presence"] },
  { title: "Elections 2027", client: "Elections 2027 Campaign", image: electionsShot, category: "Civic Technology", description: "A digital platform for sharing election-related information and supporting organized participation.", url: "https://elections2027.ikonexsystems.com", features: ["Election information", "Digital engagement", "Responsive access"] },
  { title: "Chess254", client: "Chess254 Clubhouse", image: chessShot, category: "Gaming & Community", description: "An online chess platform for players to play, learn and connect with the chess community.", url: "https://chess254.ikonexsystems.com", features: ["Play chess online", "Learning and practice", "Chess community access"] },
  { title: "Internet Billing System", category: "Payments & Finance", description: "A configurable billing platform for internet service providers and subscription businesses.", features: ["Automated customer billing", "Bandwidth monitoring", "Online payments", "Subscription management", "Invoices and receipts"],
    deployments: [{ client: "BeeSmart / BEDAK", url: "https://beesmartbedak.com", image: beesmartShot }] },
  { title: "School Management System", category: "Education", description: "One school platform covering academics, fee collection and timetabling.", features: ["Student academic records", "Exam and grading management", "Attendance tracking", "Fee tracking with M-Pesa and bank integration", "Automated receipts and balances", "Timetable generation with conflict detection", "Teacher allocation", "Parent and teacher portal", "Financial reports"] },
  { title: "Visa POS To Crypto System", category: "Payments & Finance", description: "A payment concept connecting point-of-sale transactions with digital asset workflows.", features: ["Crypto wallet integration", "Visa POS processing", "Secure transactions", "Currency conversion", "Payment analytics"] },
];

/** Every live site of a product, whichever shape the catalogue entry uses. */
export const deploymentsOf = (product) => product.deployments
  || (product.url ? [{ client: product.client, url: product.url, image: product.image }] : []);

// Bundled screenshots (captured with headless Chrome) instead of iframes: several product
// sites send X-Frame-Options / frame-ancestors and refuse to be embedded.
function SitePreview({ title, site }) {
  const [failed, setFailed] = useState(false);
  const hostname = new URL(site.url).hostname;
  return (
    <a className="product-preview" href={site.url} target="_blank" rel="noreferrer" aria-label={`Open ${title} live website`}>
      <span className="product-preview__bar" aria-hidden="true">
        <span className="product-preview__dot" /><span className="product-preview__dot" /><span className="product-preview__dot" />
        <span className="product-preview__address"><FaGlobe /> {hostname}</span>
      </span>
      <span className="product-preview__viewport">
        {failed || !site.image
          ? <span className="product-preview__fallback"><FaGlobe aria-hidden="true" />{hostname}</span>
          : <img src={site.image} alt={`${title} website preview`} loading="lazy" onError={() => setFailed(true)} />}
        <span className="product-preview__open" aria-hidden="true"><FaExternalLinkAlt /></span>
      </span>
    </a>
  );
}

function ProductSlide({ product, index, total }) {
  const { openDetails, openCheckout } = useOrder();
  const sites = deploymentsOf(product);
  const [active, setActive] = useState(0);
  const site = sites[active];
  const order = { name: product.title, section: "Our Products", category: product.category, description: product.description, features: product.features };
  return (
    <article className="product-slide" role="group" aria-roledescription="slide" aria-label={`${index + 1} of ${total}: ${product.title}`}>
      <div className="product-slide__inner">
        <div className="product-slide__media">
          {site
            ? <SitePreview key={site.url} title={site.client || product.title} site={site} />
            : <div className="product-showcase-card__planned"><FaCubes aria-hidden="true" /><span>Configurable system</span></div>}
        </div>
        <div className="product-showcase-card__body">
        <span className="product-slide__count">{String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        <span className="ix-card__eyebrow">{product.category}</span>
        <h3 className="ix-card__title">{product.title}</h3>
        {product.deployments && <div className="product-clients" role="group" aria-label={`${product.title} clients`}>
          <span className="product-clients__label">Live for</span>
          {sites.map((deployment, index) => <button key={deployment.url} type="button" className={index === active ? "is-active" : ""} aria-pressed={index === active} onClick={() => setActive(index)}>{deployment.client}</button>)}
        </div>}
        <p className="ix-card__text">{product.description}</p>
        <ul className="product-slide__features">
          {product.features.slice(0, 6).map((f) => <li key={f}><FaCheck aria-hidden="true" />{f}</li>)}
        </ul>
        <div className="product-showcase-card__actions">
          <button type="button" className="ix-btn ix-btn--outline" onClick={() => openDetails(order)}>Details <FaArrowRight aria-hidden="true" /></button>
          {site
            ? <a className="ix-btn ix-btn--primary" href={site.url} target="_blank" rel="noreferrer">Visit <FaExternalLinkAlt aria-hidden="true" /></a>
            : <button type="button" className="ix-btn ix-btn--primary" onClick={() => openCheckout(order)}><FaShoppingCart aria-hidden="true" /> Order</button>}
        </div>
        </div>
      </div>
    </article>
  );
}

const filterOptions = [
  { value: "all", label: "All products" },
  { value: "live", label: "Live websites" },
  { value: "education", label: "Education" },
  { value: "payments", label: "Payments & Finance" },
  { value: "operations", label: "Business & Community" },
];

const ProductListComponent = () => {
  const [filter, setFilter] = useState("all");
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const track = useRef(null);
  const visibleProducts = useMemo(() => products.filter((product) => {
    if (filter === "all") return true;
    if (filter === "live") return deploymentsOf(product).length > 0;
    const category = product.category === "Education" ? "education"
      : ["Payments & Finance", "Retail & Payments"].includes(product.category) ? "payments" : "operations";
    return filter === category;
  }), [filter]);
  const total = visibleProducts.length;

  const goTo = useCallback((i) => {
    const el = track.current;
    if (!el || !total) return;
    el.scrollTo({ left: ((i + total) % total) * el.clientWidth, behavior: "smooth" });
  }, [total]);

  // The active dot follows the scroll position, so swipes and trackpads stay in sync
  const onScroll = () => {
    const el = track.current;
    if (el) setCurrent(Math.round(el.scrollLeft / el.clientWidth));
  };

  useEffect(() => {
    track.current?.scrollTo({ left: 0 });
    setCurrent(0);
  }, [filter]);

  // Auto-advance, paused while the visitor hovers, focuses or touches it, or prefers less motion
  useEffect(() => {
    if (paused || total < 2 || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return undefined;
    const t = setTimeout(() => goTo(current + 1), 7000);
    return () => clearTimeout(t);
  }, [current, paused, total, goTo]);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(current + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(current - 1); }
  };

  return (
    <section className="ix-section ix-section--alt products-section" id="products">
      <div className="ix-container">
        <SectionHeader eyebrow="BUILT AND DEPLOYED BY IKONEX" icon={FaCubes} title="Our Products">
          Real digital products designed for the needs of businesses, schools and communities. Explore the interface, capabilities and live experience of each platform.
        </SectionHeader>
        <div className="products-filter" role="group" aria-label="Filter products by category">
          {filterOptions.map((option) => <button key={option.value} type="button" className={filter === option.value ? "is-active" : ""} aria-pressed={filter === option.value} onClick={() => setFilter(option.value)}>{option.label}</button>)}
        </div>
      </div>
      <div
        className="products-slider"
        role="region"
        aria-roledescription="carousel"
        aria-label="Our products"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onKeyDown={onKeyDown}
      >
        <div className="products-slider__track" ref={track} onScroll={onScroll} tabIndex={0}>
          {visibleProducts.map((product, i) => <ProductSlide key={product.title} product={product} index={i} total={total} />)}
        </div>
        {total > 1 && <>
          <button type="button" className="products-slider__arrow products-slider__arrow--prev" onClick={() => goTo(current - 1)} aria-label="Previous product"><FaChevronLeft /></button>
          <button type="button" className="products-slider__arrow products-slider__arrow--next" onClick={() => goTo(current + 1)} aria-label="Next product"><FaChevronRight /></button>
          <div className="products-slider__dots" role="group" aria-label="Choose a product">
            {visibleProducts.map((product, i) => <button key={product.title} type="button" className={i === current ? "is-active" : ""} aria-label={product.title} aria-current={i === current} onClick={() => goTo(i)} />)}
          </div>
        </>}
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        /* Full-bleed slider: cancels the section's side padding so each slide spans the screen */
        .products-slider { position:relative; margin:8px -24px 0; }
        .products-slider__track { display:flex; overflow-x:auto; scroll-snap-type:x mandatory; scroll-behavior:smooth; overscroll-behavior-x:contain; scrollbar-width:none; outline:none; }
        .products-slider__track::-webkit-scrollbar { display:none; }
        .products-slider__track:focus-visible { box-shadow:inset 0 0 0 2px var(--brand); }
        .product-slide { flex:0 0 100%; width:100%; scroll-snap-align:start; scroll-snap-stop:always; padding:8px clamp(16px,6vw,96px) 0; }
        .product-slide__inner { max-width:1280px; margin:0 auto; height:100%; display:grid; grid-template-columns:minmax(0,1.45fr) minmax(0,1fr); align-items:center; gap:clamp(24px,4vw,56px); padding:clamp(16px,2.5vw,28px); border:1px solid var(--border); border-radius:var(--radius-lg); background:var(--surface); box-shadow:var(--shadow-md); }
        .product-slide__media { border-radius:12px; overflow:hidden; border:1px solid var(--border); }
        .product-slide__count { font:700 .78rem var(--font-sans); letter-spacing:.12em; color:var(--text-subtle); margin-bottom:10px; }
        .product-slide__features { list-style:none; padding:0; margin:0 0 20px; display:grid; grid-template-columns:1fr 1fr; gap:8px 16px; }
        .product-slide__features li { display:flex; gap:8px; align-items:flex-start; font-size:.88rem; color:var(--text); line-height:1.4; }
        .product-slide__features svg { flex-shrink:0; margin-top:3px; font-size:.75rem; color:var(--brand-text); }
        .products-slider__arrow { position:absolute; top:calc(50% - 30px); z-index:3; display:grid; place-items:center; width:46px; height:46px; border-radius:50%; border:1px solid var(--border); background:var(--surface-solid); color:var(--heading); box-shadow:var(--shadow-md); cursor:pointer; transition:background .2s ease,color .2s ease,transform .2s ease; }
        .products-slider__arrow:hover { background:var(--brand); color:var(--on-brand,#fff); transform:scale(1.06); }
        .products-slider__arrow--prev { left:clamp(8px,2vw,28px); }
        .products-slider__arrow--next { right:clamp(8px,2vw,28px); }
        .products-slider__dots { display:flex; justify-content:center; flex-wrap:wrap; gap:8px; margin-top:22px; padding:0 16px; }
        .products-slider__dots button { width:9px; height:9px; padding:0; border:0; border-radius:999px; background:var(--border-strong); cursor:pointer; transition:width .3s var(--ease),background .3s ease; }
        .products-slider__dots button.is-active { width:28px; background:var(--brand); }
        .product-preview { display:block; padding:12px 12px 0; background:var(--bg-alt); text-decoration:none; }
        .product-showcase-card__planned { aspect-ratio:16/10;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;background:var(--bg-alt);border-bottom:1px solid var(--border);color:var(--text-muted);font-weight:600;font-size:.82rem; }
        .product-showcase-card__planned svg { font-size:1.3rem;color:var(--brand-text); }
        .product-preview__bar { height:22px; display:flex; align-items:center; gap:4px; padding:0 8px; background:#fff; border:1px solid #e2e8f0; border-bottom:0; border-radius:9px 9px 0 0; }
        .product-preview__dot { width:6px;height:6px;border-radius:50%;background:#ff5f57; }
        .product-preview__dot:nth-child(2) { background:#febc2e; }
        .product-preview__dot:nth-child(3) { background:#28c840; }
        .product-preview__address { margin-left:6px; height:14px; flex:1; min-width:0; display:flex; align-items:center; gap:4px; padding:0 6px; border-radius:4px; background:#f1f4f6; color:#64748b; font-size:9px; white-space:nowrap; overflow:hidden; }
        .product-preview__viewport { position:relative; display:block; aspect-ratio:16/10; overflow:hidden; background:#fff; border:1px solid #e2e8f0; border-bottom:0; }
        .product-preview__viewport img { display:block;width:100%;height:100%;object-fit:cover;object-position:top center;transition:transform .5s var(--ease); }
        .product-preview:hover .product-preview__viewport img { transform:scale(1.05); }
        .product-preview__fallback { height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;color:#64748b;font-size:.78rem; }
        .product-preview__open { position:absolute; right:8px;top:8px;display:grid;place-items:center;width:26px;height:26px;border-radius:6px;background:var(--brand);color:#fff;font-size:.7rem;opacity:0;transform:translateY(-4px);transition:opacity .2s ease,transform .2s ease;box-shadow:0 2px 8px #14231d33; }
        .product-preview:hover .product-preview__open,.product-preview:focus-visible .product-preview__open { opacity:1;transform:none; }
        .product-showcase-card__body { display:flex;flex-direction:column;min-width:0; }
        .product-slide .ix-card__eyebrow { font-size:.74rem; }
        .product-slide .ix-card__title { font-size:clamp(1.4rem,2.6vw,2rem);font-weight:800;margin:6px 0 10px; }
        .product-slide .ix-card__text { font-size:1rem;line-height:1.6;margin:0 0 16px;color:var(--text-muted); }
        .product-clients { display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 10px; }
        .product-clients__label { color:var(--text-muted);font-size:.7rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase; }
        .product-clients button { min-height:32px;border:1px solid var(--border);border-radius:999px;background:var(--surface-solid);color:var(--text);padding:5px 12px;font:600 .76rem var(--font-sans);cursor:pointer;transition:all .2s ease; }
        .product-clients button:hover { border-color:var(--border-strong);color:var(--heading); }
        .product-clients button.is-active { background:var(--brand-soft);border-color:var(--brand-border);color:var(--brand-text); }
        .product-showcase-card__actions { display:flex;gap:10px;flex-wrap:wrap;margin-top:auto; }
        .product-showcase-card__actions .ix-btn { min-height:42px;padding:8px 20px;font-size:.9rem;font-weight:700; }
        @media(max-width:900px) {
          .product-slide__inner { grid-template-columns:1fr; grid-template-rows:auto 1fr; align-items:stretch; gap:20px; }
          .product-slide__features li:nth-child(n+4) { display:none; }
          .product-slide__media { width:100%; max-width:620px; justify-self:center; }
          .product-slide__media .product-preview__viewport, .product-slide__media .product-showcase-card__planned { aspect-ratio:16/9; }
          .products-slider__arrow { top:auto; bottom:-6px; width:40px; height:40px; }
          .products-slider__dots { margin-top:26px; padding:0 64px; min-height:30px; align-items:center; }
        }
        @media(max-width:576px) { .products-slider { margin-left:-16px; margin-right:-16px; } .product-slide { padding-left:16px; padding-right:16px; } }
        @media(max-width:520px) {
          .product-slide__features { grid-template-columns:1fr; }
          .product-slide__inner { padding:14px; }
          .product-showcase-card__actions .ix-btn { flex:1;justify-content:center; }
        }
      ` }} />
    </section>
  );
};
export default ProductListComponent;
