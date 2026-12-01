import React, { useState } from "react";

import "./PartnershipPage.css";
import Header from "../components/Header";
import Seo, { SITE_URL, SITE_NAME, breadcrumbLd } from "../components/Seo";

const PARTNER_DESCRIPTION =
  "Start your own fashion rental business with DOR Dress On Rent. FOFO and FOCO franchise models, complete outfit inventory, billing software, training and marketing support. Investment ₹15L – ₹40L.";

const PARTNER_JSON_LD = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Dress On Rent Franchise & Partnership",
    url: `${SITE_URL}/partner`,
    description: PARTNER_DESCRIPTION,
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
    about: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
  },
  breadcrumbLd([
    { name: "Home", path: "/" },
    { name: "Franchise", path: "/partner" },
  ]),
];

function PartnershipPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showEarnModal, setShowEarnModal] = useState(false);

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const toggleTheme = () => {
    setTheme((currentTheme) => {
      const newTheme = currentTheme === "dark" ? "light" : "light";
      localStorage.setItem("theme", newTheme); // Save the new theme choice
      return newTheme;
    });
  };
  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="home-page dor-partner-page light-theme">
      <Seo
        title="Dress On Rent Franchise in India | FOFO & FOCO Models | DOR"
        description={PARTNER_DESCRIPTION}
        keywords="dress on rent franchise, outfit rental franchise India, fashion rental business, lehenga rental franchise, sherwani rental business, DOR franchise, FOFO FOCO franchise, clothing rental franchise, designer wear rental business, start fashion rental business"
        path="/partner"
        jsonLd={PARTNER_JSON_LD}
      />

      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        scrolled={scrolled}
        isMobileMenuOpen={isMobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
        setShowEarnModal={setShowEarnModal}
      />

      <main>

        {/* HERO */}
        <section className="dor-partner-hero" aria-labelledby="partner-hero-title">

          <div className="dor-hero-bg"></div>
          <div className="dor-hero-overlay"></div>

          <div className="dor-hero-inner">

            <h1 id="partner-hero-title" className="dor-hero-title">
              Start Your Own Fashion Business
            </h1>

            {/* h2 (not h3) so the heading order stays h1 → h2 → h3 */}
            <h2 className="dor-hero-subtitle">
              Without the Usual Stress
            </h2>

            <p className="dor-hero-description">
              Since 2018, we have built a successful outfit rental model.
              Now we are expanding across India and looking for the right
              partners to grow with us.
            </p>

            <a
              href="https://wa.me/919764767007?text=Hi,%20DOR%20-%20Dress%20On%20Rent%20Team.%20I%20am%20interested%20in%20becoming%20a%20Franchise%20Partner!"
              target="_blank"
              rel="noopener noreferrer"
              className="dor-partner-btn"
              title="Chat with the DOR franchise team on WhatsApp"
            >
              Become a Partner
            </a>

          </div>

        </section>


        {/* PARTNERSHIP OVERVIEW */}
        <section
          className="dor-partner-section dor-section-light"
          aria-labelledby="partner-overview-title"
        >

          <h2 id="partner-overview-title" className="dor-section-title">
            Partnership Overview
          </h2>

          <p className="dor-section-subtitle">
            Everything you need to start and grow your fashion rental business.
          </p>

          <div className="dor-partner-overview">

            {/* WHY PARTNER */}
            <div className="dor-overview-card">

              <h3>Why Partner</h3>

              <ul>
                <li>Digital Marketing Support</li>
                <li>Customer Handling & PR</li>
                <li>Customer Calls & Inquiries</li>
                <li>Brand Promotions</li>
              </ul>

            </div>


            {/* WHAT YOU GET */}
            <div className="dor-overview-card">

              <h3>What You Get</h3>

              <ul>
                <li>Complete Outfit Inventory</li>
                <li>Advanced Billing & Booking Software</li>
                <li>End-to-End Training</li>
                <li>Proven Business Model</li>
              </ul>

            </div>


            {/* REQUIREMENTS */}
            <div className="dor-overview-card">

              <h3>Requirements</h3>

              <ul>
                <li>Investment: ₹15L – ₹40L</li>
                <li>Showroom Size: 1000 sq ft</li>
                <li>Royalty: 10% – 40%</li>
              </ul>

            </div>

          </div>

        </section>


        {/* BUSINESS MODELS */}
        <section className="dor-partner-section" aria-labelledby="partner-models-title">

          <h2 id="partner-models-title" className="dor-section-title">
            Business Models
          </h2>

          <p className="dor-section-subtitle">
            Choose the model that suits your business vision.
          </p>

          <div className="dor-model-grid">

            <div className="dor-model-card">

              <h3>FOFO Model</h3>

              <p>
                Franchise Owned, Franchise Operated.
                You manage the showroom operations while using
                our brand, inventory, and support system.
              </p>

            </div>


            <div className="dor-model-card">

              <h3>FOCO Model</h3>

              <p>
                Franchise Owned, Company Operated.
                You invest in the business while our team
                handles operations and business growth.
              </p>

            </div>

          </div>

        </section>


        {/* CTA */}
        <section className="dor-partner-cta" aria-labelledby="partner-cta-title">

          <h2 id="partner-cta-title">
            Let’s Grow Together
          </h2>

          <p>
            Start your own fashion business with a strong brand
            and full operational support.
          </p>

          <a
            href="https://wa.me/919764767007?text=Hi%20DOR%20-%20Dress%20On%20Rent%20Team,%20I%20want%20more%20information%20about%20the%20franchise."
            target="_blank"
            rel="noopener noreferrer"
            className="dor-partner-btn dor-partner-btn-large"
            title="Contact the DOR franchise team on WhatsApp"
          >
            Contact Us
          </a>

        </section>

      </main>

    </div>
  );
}

export default PartnershipPage;