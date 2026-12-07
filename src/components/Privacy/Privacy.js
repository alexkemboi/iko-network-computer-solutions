import React from "react";
import { SITE } from "../../seo/site";
import { Breadcrumbs } from "../shared/PageParts";

// Describes what this website actually collects. Have it reviewed before relying on it legally.
const Privacy = () => (
  <section className="ix-section pg-hero">
    <div className="ix-container pg-narrow">
      <Breadcrumbs crumbs={[{ name: "Home", path: "/" }, { name: "Privacy Policy", path: "/privacy" }]} />
      <h1 className="pg-hero__title">Privacy Policy</h1>
      <div className="pg-prose">
        <p>
          This policy explains how {SITE.legalName} ("IKONEX Systems", "we") handles personal data collected through{" "}
          {SITE.url.replace("https://", "")}. We process personal data in line with Kenya's Data Protection Act, 2019.
        </p>
        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Enquiries:</strong> your name, email address, phone number, the service you are interested in and
            your message when you use the contact form.
          </li>
          <li>
            <strong>Orders and payments:</strong> your name, phone number and order details when you order a product or
            service. M-Pesa payments are processed by Safaricom; we do not see your M-Pesa PIN.
          </li>
          <li>
            <strong>Client portal accounts:</strong> the details you provide when you register and use the portal.
          </li>
          <li>
            <strong>Analytics (only with your consent):</strong> if you accept analytics cookies, Google Analytics
            records how the site is used, such as pages visited and device type.
          </li>
        </ul>
        <h2>How we use it</h2>
        <p>
          We use your data to reply to enquiries, prepare proposals, deliver and support the services you request,
          process payments and improve this website. We do not sell personal data.
        </p>
        <h2>Sharing and storage</h2>
        <p>
          We share data only with service providers needed to run the site and our services — for example hosting,
          email delivery, SMS and payment providers — and where required by law. We keep enquiry and order records only
          as long as needed for these purposes and our legal obligations.
        </p>
        <h2>Your rights</h2>
        <p>
          You may ask to access, correct or delete your personal data, or object to its processing. You can change your
          analytics choice at any time by clearing this site's data in your browser. To make a request, email{" "}
          <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call{" "}
          <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>.
        </p>
      </div>
    </div>
  </section>
);

export default Privacy;
