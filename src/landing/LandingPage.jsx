
import React, { useEffect } from "react";

// Shared styles first, then every section.
import "./base.css";

import Header from "./Header";
import Hero from "./Hero";
import Marquee from "./Marquee";
import Collections from "./Collections";
import QuoteBand from "./QuoteBand";
import Benefits from "./Benefits";
import Reviews from "./ReviewsSection";
import EnquiryForm from "./EnquiryForm";
import Faq from "./Faq";
import SocialSidebar from "./SocialSidebar";
import PopupEnquiry from "./PopupEnquiry";

export default function LandingPage() {
  useEffect(() => {
    document.title =
      "DOR — Dress On Rent | Designer Outfits on Rent in Pune & Nagpur";
  }, []);

  return (
    <main className="dor-page">
      <Header />

      <Hero />

      <Marquee />

      <Collections />

      <QuoteBand />

      <Benefits />

      <Reviews />

      {/* Main Enquiry Form */}
      <EnquiryForm variant="lead" />

      <Faq />

      <SocialSidebar />

      {/* Popup Enquiry Form */}
      <PopupEnquiry />
    </main>
  );
}
