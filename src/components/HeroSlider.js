import React, { useState, useEffect } from "react";
import "./HeroSlider.css";

/* =========================
   SEO HEADING (H1)
   Only one h1 per page. Visually hidden, still read by search engines
   and screen readers. Edit the text to match your main keywords.
========================= */

const SEO_H1_TEXT =
  "Dress On Rent: Designer Lehengas, Sherwanis and Party Wear on Rent for Men & Women";

const visuallyHidden = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0
};

/* =========================
   SLIDES DATA
   Desktop + Mobile Images
   - alt: describes the slide image (used when the slide has no text)
   - title: null when the slide has no heading text
========================= */

const slidesData = [
  {
    image: "/h211.webp",
    mobileImage: "/h1m.webp",
    alt: "Dress On Rent designer outfit collection",
    tagline: "",
    title: null,
    desc: ""
  },

  {
    image: "/h222.webp",
    mobileImage: "/h6m.webp",
    alt: "Dress On Rent latest rental outfits",
    tagline: "",
    title: null,
    desc: ""
  },

  {
    image: "/h111.webp",
    mobileImage: "/h11m.webp",
    alt: "Elegant maternity outfits on rent from Dress On Rent",
    tagline: "Pure Moments. Safe Memories.",
    title: (
      <>
        Wrapped in Love<span> Styled in Elegance</span>
      </>
    ),
    desc:
      "Elegant maternity outfits by DOR Dress on Rent, crafted with utmost hygiene, care & comfort for your special journey"
  },

  {
    image: "/h122.webp",
    mobileImage: "/h12m.webp",
    alt: "Party wear gowns and dresses on rent from Dress On Rent",
    tagline: "More Glam, More Power, More You",
    title: (
      <>
        Dressed to Dazzle <span>at Your Doorstep</span>
      </>
    ),
    desc:
      "From date nights to girls parties, never worry about what to wear for any stylish occasion "
  },

  {
    image: "/h1422.webp",
    mobileImage: "/h14m.webp",
    alt: "Designer lehengas on rent from Dress On Rent",
    tagline: "Create Memories, Not Expenses",
    title: (
      <>
        Wear <span>the Dream</span>
      </>
    ),
    desc:
      "Stunning lehengas by DOR Dress on Rent, made for moments you’ll cherish forever."
  },

  {
    image: "/h133.webp",
    mobileImage: "/h13m.webp",
    alt: "Royal sherwanis on rent from Dress On Rent",
    tagline: "Where Kings Begin Their Forever",
    title: (
      <>
        Crowned for <span>the Big Day</span>
      </>
    ),
    desc:
      "Royal sherwanis by DOR Dress on Rent, crafted for your once-in-a-lifetime moment."
  }
];

/* =========================
   COMPONENT
========================= */

const HeroSlider = () => {
  const [index, setIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  /* =========================
     DETECT MOBILE SCREEN
  ========================= */
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  /* =========================
     AUTO SLIDE
  ========================= */
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slidesData.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  /* =========================
     NAVIGATION
  ========================= */
  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slidesData.length);
  };

  const prevSlide = () => {
    setIndex((prev) => (prev === 0 ? slidesData.length - 1 : prev - 1));
  };

  const handleKey = (action) => (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      action();
    }
  };

  /* =========================
     RENDER
  ========================= */
  return (
    <section
      className="hero-slider"
      aria-roledescription="carousel"
      aria-label="Featured outfit collections"
    >
      {/* Single page-level heading for SEO */}
      <h1 style={visuallyHidden}>{SEO_H1_TEXT}</h1>

      {slidesData.map((slide, i) => {
        /* Choose correct image */
        const bgImage =
          isMobile && slide.mobileImage ? slide.mobileImage : slide.image;

        const hasText = Boolean(slide.title || slide.tagline || slide.desc);

        return (
          <div
            key={i}
            className={`hero-slide ${i === index ? "active" : ""}`}
            style={{
              backgroundImage: `url(${bgImage})`
            }}
            aria-hidden={i !== index}
            /* Slides without text are exposed as images with alt text */
            {...(!hasText ? { role: "img", "aria-label": slide.alt } : {})}
          >
            {/* Overlay */}
            <div className="hero-overlay" />

            {/* Content (rendered only when the slide has text) */}
            {hasText && (
              <div className="hero-content">
                {/* Tagline */}
                {slide.tagline && (
                  <p className="hero-tagline animate animate-1">
                    {slide.tagline}
                  </p>
                )}

                {/* Title: h2 because the page h1 is above */}
                {slide.title && (
                  <h2 className="hero-title animate animate-2">
                    {slide.title}
                  </h2>
                )}

                {/* Description */}
                {slide.desc && (
                  <p className="hero-desc animate animate-3">{slide.desc}</p>
                )}

                {/* CTA */}
                {/* <div className="hero-actions animate animate-4">
                  <a href="#" className="hero-btn primary">
                    Get Service →
                  </a>
                </div> */}
              </div>
            )}
          </div>
        );
      })}

      {/* =========================
          ARROWS
      ========================= */}
      <div
        className="hero-nav hero-prev"
        role="button"
        tabIndex={0}
        aria-label="Previous slide"
        onClick={prevSlide}
        onKeyDown={handleKey(prevSlide)}
      >
        ‹
      </div>

      <div
        className="hero-nav hero-next"
        role="button"
        tabIndex={0}
        aria-label="Next slide"
        onClick={nextSlide}
        onKeyDown={handleKey(nextSlide)}
      >
        ›
      </div>

      {/* =========================
          DOTS
      ========================= */}
      <div className="hero-dots">
        {slidesData.map((_, i) => (
          <span
            key={i}
            className={`hero-dot ${i === index ? "active" : ""}`}
            role="button"
            tabIndex={0}
            aria-label={`Go to slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            onKeyDown={handleKey(() => setIndex(i))}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSlider;