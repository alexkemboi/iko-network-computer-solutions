/*
 * Every public page: its URL, unique title/description, structured data and
 * what it renders. Used by the app in the browser and by the build-time
 * prerenderer (scripts/prerender.js), so both always agree.
 */
import React from "react";
import Home from "./components/Home/Home";
import HomeSections from "./components/Home/HomeSections";
import ProductListComponent from "./components/ProductListingComponent/ProductListingComponent";
import ServiceListComponent from "./components/ServiceListingComponent/ServiceListingComponent";
import TrainingComponent from "./components/Training/Training";
import ResearchComponent from "./components/Research and Innovation/Research";
import Capabilities from "./components/Capabilities/Capabilities";
import Portfolio from "./components/Portfolio/Portfolio";
import Clients from "./components/Clients/Clients";
import ServicesHub from "./components/Services/ServicesHub";
import ServicePage from "./components/Services/ServicePage";
import InsightsIndex from "./components/Insights/InsightsIndex";
import ArticlePage from "./components/Insights/ArticlePage";
import Privacy from "./components/Privacy/Privacy";
import NotFound from "./components/NotFound/NotFound";
import { SERVICES } from "./content/services";
import { ARTICLES } from "./content/articles";
import { SITE, withBrand } from "./seo/site";
import {
  articleSchema,
  breadcrumbSchema,
  faqSchema,
  graph,
  itemListSchema,
  organizationSchema,
  professionalServiceSchema,
  serviceSchema,
  websiteSchema,
} from "./seo/schema";

const HOME = { name: "Home", path: "/" };

const page = ({ path, title, description, crumbs, render, schema = [], ...rest }) => {
  const trail = crumbs ? [HOME, ...crumbs] : null;
  return {
    path,
    render,
    crumbs: trail,
    meta: {
      path,
      title: withBrand(title),
      description,
      ...rest,
      jsonLd: graph([organizationSchema(), ...schema, trail && breadcrumbSchema(trail)]),
    },
  };
};

const STATIC_PAGES = [
  page({
    path: "/",
    title: "IT Consultancy & Software Development Company in Kenya",
    description: SITE.description,
    schema: [websiteSchema(), professionalServiceSchema(SERVICES)],
    render: () => (
      <>
        <Home />
        <HomeSections />
        <ProductListComponent />
        <Clients />
      </>
    ),
  }),
  page({
    path: "/services",
    title: "IT Services & Software Solutions in Kenya",
    description:
      "IT consultancy, custom software, ERP, web and mobile apps, cloud, system integration, IT infrastructure and support for businesses in Nairobi and Kenya.",
    crumbs: [{ name: "Services", path: "/services" }],
    schema: [
      professionalServiceSchema(SERVICES),
      itemListSchema("IT services", SERVICES.map((s) => ({ name: s.name, path: `/services/${s.slug}` }))),
    ],
    render: () => <ServicesHub />,
  }),
  page({
    path: "/what-we-do",
    title: "What We Do: Software, AI, Data Analytics & Training",
    description:
      "Software engineering, artificial intelligence, data analytics, research and practical training from IKONEX Systems, a Nairobi-based technology company.",
    crumbs: [{ name: "What We Do", path: "/what-we-do" }],
    render: () => (
      <>
        <Capabilities />
        <ServiceListComponent />
      </>
    ),
  }),
  page({
    path: "/training",
    title: "Software Development Training in Nairobi, Kenya",
    description:
      "Practical software development training in Kenya: web development, full-stack, backend and APIs, databases, DevOps and the software development lifecycle.",
    crumbs: [{ name: "Training", path: "/training" }],
    render: () => <TrainingComponent />,
  }),
  page({
    path: "/research",
    title: "Technology Research, AI & Data Analytics in Kenya",
    description:
      "Applied technology research, AI and intelligent systems, business intelligence and innovation support for organisations in Kenya and East Africa.",
    crumbs: [{ name: "Research & Innovation", path: "/research" }],
    render: () => <ResearchComponent />,
  }),
  page({
    path: "/portfolio",
    title: "Software Development Portfolio & Clients in Kenya",
    description:
      "Live platforms built by IKONEX Systems: property management, lending, point of sale, ISP billing and business websites serving clients across Kenya.",
    crumbs: [{ name: "Portfolio", path: "/portfolio" }],
    render: () => (
      <>
        <Portfolio />
        <Clients />
      </>
    ),
  }),
  page({
    path: "/cyber-digital-services",
    title: "Cyber Services, Graphic Design & Printing in Nairobi",
    description:
      "Cyber and online services, document processing, graphic design, branding and printing for individuals and businesses in Nairobi, from IKONEX Systems.",
    crumbs: [{ name: "Cyber & Digital Services", path: "/cyber-digital-services" }],
    render: () => <ServiceListComponent dedicated />,
  }),
  page({
    path: "/insights",
    title: "IT & Software Insights for Kenyan Businesses",
    description:
      "Practical guides on custom software, ERP, cloud, system integration and digital transformation for business leaders in Kenya and East Africa.",
    crumbs: [{ name: "Insights", path: "/insights" }],
    schema: [itemListSchema("Insights", ARTICLES.map((a) => ({ name: a.title, path: `/insights/${a.slug}` })))],
    render: () => <InsightsIndex />,
  }),
  page({
    path: "/privacy",
    title: "Privacy Policy",
    description:
      "How IKONEX Systems collects, uses and protects personal data submitted through this website, in line with Kenya's Data Protection Act, 2019.",
    crumbs: [{ name: "Privacy Policy", path: "/privacy" }],
    render: () => <Privacy />,
  }),
];

const SERVICE_PAGES = SERVICES.map((service) =>
  page({
    path: `/services/${service.slug}`,
    title: service.title,
    description: service.description,
    crumbs: [
      { name: "Services", path: "/services" },
      { name: service.name, path: `/services/${service.slug}` },
    ],
    schema: [serviceSchema(service), service.faqs && service.faqs.length ? faqSchema(service.faqs) : null],
    render: () => <ServicePage service={service} />,
  })
);

const ARTICLE_PAGES = ARTICLES.map((article) =>
  page({
    path: `/insights/${article.slug}`,
    title: article.seoTitle || article.title,
    description: article.description,
    type: "article",
    article: { published: article.datePublished, modified: article.dateModified, section: article.category },
    crumbs: [
      { name: "Insights", path: "/insights" },
      { name: article.title, path: `/insights/${article.slug}` },
    ],
    schema: [articleSchema(article)],
    render: () => <ArticlePage article={article} />,
  })
);

export const PAGES = [...STATIC_PAGES, ...SERVICE_PAGES, ...ARTICLE_PAGES];

const BY_PATH = new Map(PAGES.map((p) => [p.path, p]));

export const NOT_FOUND = {
  path: null,
  status: 404,
  crumbs: null,
  render: () => <NotFound />,
  meta: {
    path: "/404",
    title: withBrand("Page Not Found"),
    description: "The page you are looking for could not be found. Browse IKONEX Systems IT services, insights and contact details.",
    noindex: true,
  },
};

export const resolvePage = (path) => BY_PATH.get(path) || NOT_FOUND;
