
import React, { useEffect, useState } from "react";
import logo from "../assets/DOR black.png";
import { Brand } from "./Brand";
import { collections } from "./data";
import { whatsappLink } from "./whatsapp";
import "./dor-theme.css";
import "./Hero.css";

/* =====================================================
   DOR FASHION HERO SLIDER
   4 Women's Looks + 3 Men's Looks
===================================================== */

const heroImages = [
  // ================= WOMEN'S COLLECTION =================

   {
    src: "https://framerusercontent.com/images/xPFuqBVb6xEXjCwni3TWW3NxA.jpg?height=3466&scale-down-to=4096&width=5200",
    alt: "Red bridal lehenga with flowing dupatta",
  },
  {
    src: "https://static.wixstatic.com/media/35f55a_aef0a1a50d9a43cfa6ec73025148dddb~mv2.jpg/v1/fill/w_500%2Ch_389%2Cal_c%2Cq_80%2Cenc_avif%2Cquality_auto/35f55a_aef0a1a50d9a43cfa6ec73025148dddb~mv2.jpg",
    alt: "Golden lehenga twirling in motion",
  },
  {
    src: "https://images-pw.pixieset.com/site/goYKyJ/LWEL0b/LUC04652-e6ada4f2-1500.jpg",
    alt: "Floral lehenga with flowing dupatta",
  },
  {
    src: "https://images-pw.pixieset.com/site/goYKyJ/LWEL0b/LUC04652-e6ada4f2-1500.jpg",
    alt: "Floral lehenga with flowing dupatta",
    category: "Bridal Edit",
  },

  // ================= MEN'S COLLECTION =================

  {
    src: "https://www.mahavir-nx.com/cdn/shop/files/wedding-sherwani-ivory-jardozi-embroidered-groom-sherwani_1000x.jpg?v=1769170151",
    alt: "Royal ivory embroidered men's sherwani",
    category: "Royal Sherwani",
  },
  {
    src: "https://houseofmartin.in/cdn/shop/files/1af6fce2-5204-4c4b-bf2d-b8b31296fb6b.png?v=1762861035",
    alt: "Black luxury embroidered Jodhpuri bandhgala",
    category: "Jodhpuri Edit",
  },
  {
    src: "https://bhavyabhasin.com/cdn/shop/files/IMG_0795.jpg?v=1744810576",
    alt: "Ivory and gold traditional groom sherwani",
    category: "Groom Collection",
  },
];

export default function Hero() {
  const [activeImage, setActiveImage] = useState(0);

  /* Automatic image slider */

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveImage((prev) => (prev + 1) % heroImages.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  /* Manual slider navigation */

  const showImage = (index) => {
    setActiveImage(index);
  };

  return (
    <section className="dor-hero" id="home">

      {/* ================= LEFT CONTENT ================= */}

      <div className="dor-hero-copy">

        <div className="dor-hero-offer">
          <span className="dor-offer-spark">✦</span>

          <strong>
            <Brand /> — DRESS ON RENT
          </strong>

          <span className="dor-offer-line" />

          THE OCCASION-WEAR EDIT
        </div>

        <h1>
          Dress like<br />
          the <em>moment</em><br />
          is yours.
        </h1>

        <p>
          Wedding guest, bride-to-be or party icon —
          discover a statement outfit at <Brand /> for
          your special day, without buying it forever.
          From stunning bridal lehengas to royal men's
          sherwanis, find your perfect occasion look.
        </p>

        <div className="dor-hero-actions">

          <a
            className="dor-btn dor-btn-dark"
            href="#collections"
          >
            Explore the collection <span>↗</span>
          </a>

          <a
            className="dor-text-link"
            href={whatsappLink(
              "Hi DOR — Dress On Rent! Help me find an outfit for my occasion."
            )}
            target="_blank"
            rel="noreferrer"
          >
            Find my look <span>→</span>
          </a>

        </div>

        {/* Trust Section */}

        <div className="dor-hero-trust">

          <span className="dor-trust-star">✦</span>

          <div>
            <strong>Try it. Love it. Rent it.</strong>

            <small>
              In-store outfit trials at <Brand /> in Pune &amp; Nagpur
            </small>
          </div>

        </div>

      </div>

      {/* ================= RIGHT IMAGE AREA ================= */}

      <div className="dor-hero-visual">

        <div className="dor-hero-image">

          {/* Fashion Image Slider */}

          {heroImages.map((image, index) => (
            <img
              key={image.src}
              src={image.src}
              alt={image.alt}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              className={`dor-slide-image ${
                activeImage === index ? "active" : ""
              }`}
            />
          ))}

          <div className="dor-image-overlay" />

        </div>

        {/* ================= SLIDER DOTS ================= */}

        <div className="dor-slider-dots">

          {heroImages.map((image, index) => (
            <button
              key={image.src}
              type="button"
              className={activeImage === index ? "active" : ""}
              onClick={() => showImage(index)}
              aria-label={`Show ${image.category}`}
              aria-current={activeImage === index ? "true" : undefined}
            />
          ))}

        </div>

        {/* ================= ROTATING BADGE ================= */}

        <div className="dor-badge" aria-hidden="true">

          <svg
            viewBox="0 0 120 120"
            className="dor-badge-ring"
          >

            <defs>
              <path
                id="dorBadgePath"
                d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
              />
            </defs>

            <text>
              <textPath
                href="#dorBadgePath"
                textLength="286"
                lengthAdjust="spacing"
              >
                DRESS ON RENT ✦ DOR ✦ PUNE ✦ NAGPUR ✦
              </textPath>
            </text>

          </svg>

          <img
            src={logo}
            alt=""
            className="dor-badge-logo"
          />

        </div>

        {/* ================= COLLECTION CHIP ================= */}

        <div className="dor-hero-chip">

          <span
            className="dor-hero-chip-img"
            style={{
              backgroundImage: `url("${collections[0].image}")`,
            }}
          />

          <small>
            <Brand /> Bridal Edit
          </small>

        </div>

        {/* ================= FLOATING NOTE ================= */}

        <div className="dor-floating-note">

          <span>✦</span>

          <div>
            <strong>One special day</strong>

            <small>
              One unforgettable look, by <Brand />
            </small>
          </div>

        </div>

        {/* ================= SLIDER INDEX ================= */}

        <div className="dor-hero-index">
          <Brand />
          <span>•</span>
          {String(activeImage + 1).padStart(2, "0")}
        </div>

      </div>

      {/* ================= BOTTOM TEXT ================= */}

      <div className="dor-hero-bottom">

        <span>
          01 — CELEBRATE IN STYLE WITH <Brand />
        </span>

        <span>
          SCROLL TO DISCOVER ↓
        </span>

      </div>

    </section>
  );
}
