import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  Smartphone,
  Zap,
  ShieldCheck,
  Shirt,
  Sparkles,
  MapPin,
  Star
} from "lucide-react";
import Header from "../components/Header";

import "../styles/DownloadApp.css";

/* TODO: replace these file names with your real screenshots in src/assets */
import frontShot1 from "../assets/ss1.png";
import frontShot2 from "../assets/ss3.png";
import backShot1 from "../assets/ss2.png";
import backShot2 from "../assets/ss4.png";

/* Screenshots shown inside each phone. Add or remove items freely. */
const FRONT_SCREENS = [frontShot1, frontShot2];
const BACK_SCREENS = [backShot1, backShot2];

/* TODO: replace with your real store links */
const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=YOUR_APP_ID";
const APP_STORE_URL = "https://apps.apple.com/app/idYOUR_APP_ID";

/* ---------- SEO ---------- */
const SITE_URL = "https://www.dordressonrent.com";
const PAGE_URL = `${SITE_URL}/download-app`;
/* TODO: put a 1200x630 preview image in /public and update this path */
const OG_IMAGE = `${SITE_URL}/og-download-app.jpg`;

const SEO_TITLE = "Download DOR App | Dress On Rent App for Android & iOS";
const SEO_DESCRIPTION =
  "Download the DOR (Dress On Rent) app for Android and iPhone. Rent designer lehengas, sherwanis, gowns and suits in Pune, Pimpri-Chinchwad & Nagpur. Browse new collections, pick your nearest store and book in a few taps.";
const SEO_KEYWORDS =
  "DOR app, DOR app download, Dress On Rent app, dress on rent app download, dress rental app India, outfit rental app, rent lehenga app, sherwani on rent app, gown on rent app, designer dress rental app Pune, dress on rent app Nagpur, wedding outfit rental app, party wear rental app, DOR Android app, DOR iOS app, DOR iPhone app, Google Play DOR, App Store DOR, book outfit online, rent outfit online Pune, rent outfit online Nagpur";

const APP_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "DOR - Dress On Rent",
  description: SEO_DESCRIPTION,
  url: PAGE_URL,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "ANDROID, IOS",
  inLanguage: "en-IN",
  downloadUrl: [PLAY_STORE_URL, APP_STORE_URL],
  offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
  publisher: {
    "@type": "Organization",
    name: "DOR - Dress On Rent",
    url: SITE_URL
  }
};

const MARQUEE_ITEMS = [
  "Men's Collection",
  "Women's Collection",
  "Wedding Wear",
  "Party Wear",
  "Festive Wear",
  "Designer Outfits"
];

const FEATURES = [
  {
    icon: Shirt,
    title: "Latest Collections",
    text: "Browse fresh arrivals for men and women, right from your phone."
  },
  {
    icon: Zap,
    title: "Quick Booking",
    text: "Pick an outfit and book it in just a few taps. No long forms."
  },
  {
    icon: MapPin,
    title: "Your Nearest Store",
    text: "Choose your city store and see what is available around you."
  },
  {
    icon: ShieldCheck,
    title: "Secure & Trusted",
    text: "A smooth and safe rental experience from start to finish."
  }
];

const STEPS = [
  { title: "Download the app", text: "Get it from Google Play or the App Store." },
  { title: "Choose your store", text: "Select the Dress On Rent store nearest to you." },
  { title: "Pick and book", text: "Choose your outfit, book it and make a statement." }
];

const AndroidIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M3.6 2.3a1.5 1.5 0 0 0-.6 1.2v17a1.5 1.5 0 0 0 .6 1.2l9.8-9.7L3.6 2.3zm10.9 8.5 2.7-2.7L5.6 1.6l8.9 9.2zm0 2.4-8.9 9.2 11.6-6.5-2.7-2.7zm5.1-3.1-2.5-1.4-2.9 2.9 2.9 2.9 2.5-1.4a1.5 1.5 0 0 0 0-3z" />
  </svg>
);

const AppleIcon = () => (
  <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.8-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7 2-1.1 2.8-2.2c.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.9zM14.1 5.6c.6-.8 1.1-1.8.9-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.8-1.3z" />
  </svg>
);

function detectPlatform() {
  if (typeof navigator === "undefined") return "other";
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua)) return "ios";
  // iPadOS reports itself as a Mac, so check for touch support
  if (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1) return "ios";
  return "other";
}

function StoreButton({ href, icon, small, label, recommended }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`store-download-btn ${recommended ? "is-recommended" : ""}`}
    >
      {recommended && <span className="dl-recommended-badge">For your device</span>}
      {icon}
      <div>
        <small>{small}</small>
        <strong>{label}</strong>
      </div>
    </a>
  );
}

/* A phone whose screen cycles through app screenshots with a crossfade */
function PhoneScreen({ images, interval, alt }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length < 2) return undefined;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="dl-phone-screen">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${alt} screen ${i + 1}`}
          className={`dl-shot ${i === active ? "is-active" : ""}`}
          loading="lazy"
          draggable="false"
        />
      ))}

      {images.length > 1 && (
        <div className="dl-shot-dots" aria-hidden="true">
          {images.map((src, i) => (
            <span key={src} className={i === active ? "is-active" : ""} />
          ))}
        </div>
      )}
    </div>
  );
}

function DownloadApp() {
  const navigate = useNavigate();

  // Light theme is the default. Dark is used only if the user explicitly chose it.
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("theme") === "dark" ? "dark" : "light";
    } catch (e) {
      return "light";
    }
  });
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [platform] = useState(detectPlatform);

  const stageRef = useRef(null);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      /* storage not available */
    }
    setTheme(next);
    // The global Footer (App.js) listens to this so it follows the theme
    window.dispatchEvent(new Event("themeChanged"));
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);

  // The Share Your Wardrobe modal lives on the home page, so send the user there
  const openEarnModal = () => navigate("/");

  // Always start at the top of the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Keep the body background in sync with the theme (avoids a dark flash on overscroll)
  useEffect(() => {
    const previous = document.body.style.backgroundColor;
    document.body.style.backgroundColor = theme === "light" ? "#F3EFEA" : "#2C2B30";
    return () => {
      document.body.style.backgroundColor = previous;
    };
  }, [theme]);

  // Shrink the header on scroll
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reveal elements when they enter the viewport
  useEffect(() => {
    const items = document.querySelectorAll(".dl-reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Parallax tilt: the mouse position is written to CSS variables on the stage
  const handleTilt = (e) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    stage.style.setProperty("--mx", x.toFixed(3));
    stage.style.setProperty("--my", y.toFixed(3));
  };

  const resetTilt = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.setProperty("--mx", "0");
    stage.style.setProperty("--my", "0");
  };

  const hint =
    platform === "android"
      ? "We detected an Android phone. Grab the app from Google Play."
      : platform === "ios"
      ? "We detected an iPhone. Grab the app from the App Store."
      : "Open this page on your phone to install the app in one tap.";

  return (
    <div className={`home-page download-page ${theme === "light" ? "light-theme" : "dark-theme"}`}>
      {/* ================= SEO ================= */}
      <Helmet>
        <title>{SEO_TITLE}</title>
        <meta name="description" content={SEO_DESCRIPTION} />
        <meta name="keywords" content={SEO_KEYWORDS} />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={PAGE_URL} />

        {/* Open Graph (WhatsApp, Facebook, LinkedIn) */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="DOR - Dress On Rent" />
        <meta property="og:title" content={SEO_TITLE} />
        <meta property="og:description" content={SEO_DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:locale" content="en_IN" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SEO_TITLE} />
        <meta name="twitter:description" content={SEO_DESCRIPTION} />
        <meta name="twitter:image" content={OG_IMAGE} />

        {/* Structured data: mobile app */}
        <script type="application/ld+json">{JSON.stringify(APP_SCHEMA)}</script>
      </Helmet>

      <Header
        theme={theme}
        toggleTheme={toggleTheme}
        scrolled={scrolled}
        isMobileMenuOpen={isMobileMenuOpen}
        toggleMobileMenu={toggleMobileMenu}
        setShowEarnModal={openEarnModal}
      />

      <main>
        {/* ================= HERO ================= */}
        <section className="dl-hero">
          <span className="dl-orb dl-orb-1" />
          <span className="dl-orb dl-orb-2" />
          <span className="dl-orb dl-orb-3" />

          <div className="dl-hero-inner">
            <div className="dl-hero-text">
              <span className="dl-badge">
                <Sparkles size={16} /> Available on Android &amp; iOS
              </span>

              <h1 className="dl-title">
                Your wardrobe,
                <br />
                now in <span>your pocket</span>
              </h1>

              <p className="dl-subtitle">
                Download the Dress On Rent (DOR) app to rent designer lehengas,
                sherwanis, gowns and suits faster. Explore new collections and book
                your look in a few taps.
              </p>

              <div className="download-store-buttons">
                <StoreButton
                  href={PLAY_STORE_URL}
                  icon={<AndroidIcon />}
                  small="GET IT ON"
                  label="Google Play"
                  recommended={platform === "android"}
                />
                <StoreButton
                  href={APP_STORE_URL}
                  icon={<AppleIcon />}
                  small="DOWNLOAD ON THE"
                  label="App Store"
                  recommended={platform === "ios"}
                />
              </div>

              <p className="dl-hint">
                <Smartphone size={16} /> {hint}
              </p>
            </div>

            {/* Two crossed phones with real app screenshots.
                On mobile this block is shown FIRST (see CSS: order: -1) */}
            <div
              className="dl-phone-stage"
              ref={stageRef}
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
            >
              <span className="dl-stage-ring" aria-hidden="true" />

              <span className="dl-chip dl-chip-1">
                <Sparkles size={14} /> New Arrivals
              </span>
              <span className="dl-chip dl-chip-2">
                <Zap size={14} /> Quick Booking
              </span>
              <span className="dl-chip dl-chip-3">
                <Star size={14} /> Trusted
              </span>

              {/* Back phone */}
              <div className="dl-device dl-device-back">
                <div className="dl-phone-float dl-float-slow">
                  <div className="dl-phone">
                    <div className="dl-phone-notch" />
                    <PhoneScreen
                      images={BACK_SCREENS}
                      interval={4600}
                      alt="Dress On Rent app"
                    />
                  </div>
                </div>
              </div>

              {/* Front phone */}
              <div className="dl-device dl-device-front">
                <div className="dl-phone-float">
                  <div className="dl-phone">
                    <div className="dl-phone-notch" />
                    <PhoneScreen
                      images={FRONT_SCREENS}
                      interval={3800}
                      alt="Dress On Rent app"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <div className="dl-marquee" aria-hidden="true">
          <div className="dl-marquee-track">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
              <span key={index}>
                {item} <em>&#10022;</em>
              </span>
            ))}
          </div>
        </div>

        {/* ================= FEATURES ================= */}
        <section className="dl-section">
          <h2 className="dl-section-title dl-reveal">Why you will love the DOR app</h2>
          <p className="dl-section-sub dl-reveal">
            Everything you need to find, book and enjoy your perfect outfit.
          </p>

          <div className="dl-feature-grid">
            {FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  className="dl-feature-card dl-reveal"
                  key={feature.title}
                  style={{ "--d": `${index * 90}ms` }}
                >
                  <div className="dl-feature-icon">
                    <Icon size={26} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================= STEPS ================= */}
        <section className="dl-section">
          <h2 className="dl-section-title dl-reveal">Get started in 3 steps</h2>

          <div className="dl-steps">
            {STEPS.map((step, index) => (
              <div
                className="dl-step dl-reveal"
                key={step.title}
                style={{ "--d": `${index * 120}ms` }}
              >
                <span className="dl-step-number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= FINAL CTA ================= */}
        <section className="dl-section">
          <div className="dl-cta dl-reveal">
            <h2>Ready to dress to impress?</h2>
            <p>Download the app and unlock a smarter way to rent outfits.</p>
            <div className="download-store-buttons">
              <StoreButton
                href={PLAY_STORE_URL}
                icon={<AndroidIcon />}
                small="GET IT ON"
                label="Google Play"
              />
              <StoreButton
                href={APP_STORE_URL}
                icon={<AppleIcon />}
                small="DOWNLOAD ON THE"
                label="App Store"
              />
            </div>
          </div>
        </section>
      </main>

      {/* Footer is rendered globally from App.js */}
    </div>
  );
}

export default DownloadApp;