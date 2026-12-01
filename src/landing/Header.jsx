
import React from "react";
import logo from "../assets/DOR black.png";
import { Brand } from "./Brand";
import { whatsappLink } from "./whatsapp";
import "./Header.css";

const APP_URL = "https://www.dordressonrent.com/";

function DORLogo() {
  return (
    <span className="dor-brand-logo">
      <img
        src={logo}
        alt="DOR Dress On Rent"
        className="dor-official-logo-img"
      />
    </span>
  );
}

function DownloadIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      className="dor-nav-app-icon"
    >
      <path
        d="M12 4v10m0 0l-4-4m4 4l4-4M5 19h14"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Header() {
  return (
    <div className="dor-header-fixed">

      {/* Top Announcement Bar */}
      <div className="dor-topline">
        <strong>
          <Brand dark /> — DRESS ON RENT
        </strong>
        <span>THE DESIGNER OUTFIT RENTAL EDIT</span>
      </div>

      {/* Main Navigation */}
      <header className="dor-nav">

        {/* Logo */}
        <a
          className="dor-logo"
          href="#home"
          aria-label="DOR Dress On Rent home"
        >
          <DORLogo />
        </a>

        {/* Navigation Links */}
        <nav className="dor-nav-links">
          <a href="#collections">Collections</a>
          <a href="#how-it-works">Why DOR</a>
          <a href="#reviews">Reviews</a>
        </nav>

        {/* Action Buttons */}
        <div className="dor-nav-actions">

          <a
            className="dor-nav-app"
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download the DOR app"
          >
            <DownloadIcon />
            <span className="dor-txt-full">Download App</span>
            <span className="dor-txt-short">App</span>
          </a>

          <a
            className="dor-nav-cta"
            href={whatsappLink(
              "Hi DOR — Dress On Rent! I want to explore outfits on rent."
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Enquire on WhatsApp"
          >
            <span className="dor-txt-full">
              Enquire on WhatsApp
            </span>

            <span className="dor-txt-short">
              WhatsApp
            </span>

            <span className="dor-nav-arrow" aria-hidden="true">
              ↗
            </span>
          </a>

        </div>
      </header>
    </div>
  );
}
