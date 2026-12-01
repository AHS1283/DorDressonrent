import React, { useEffect, useMemo, useRef, useState } from "react";
import { db } from "../firebaseConfig";
import { collection, onSnapshot, orderBy, query, limit } from "firebase/firestore";
import "./CustomerReviewsSection.css";

// Autoplay settings
const AUTOPLAY_INTERVAL = 4000; // 4 seconds between slides

// Defined once, outside the component, so it is not re-created on every render
const Stars = ({ value = 5 }) => {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span role="img" aria-label={`Rated ${value} out of 5 stars`}>
      {"★".repeat(full)}{half ? "☆" : ""}{"☆".repeat(empty)}
    </span>
  );
};

export default function CustomerReviewsSection({
  sectionTitle = "What Our Customers Say",
  sectionSubtitle = "Real people. Real fits. Real love ✦",
  threshold = 0.35,
  maxItems = 12,
}) {
  const [reviews, setReviews] = useState([]);
  const vidsRef = useRef([]);
  const cardsRef = useRef([]);
  const carouselRef = useRef(null);

  // live Firestore subscription
  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"), limit(maxItems));
    const unsub = onSnapshot(q, (snap) => {
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      setReviews(items);
    });
    return () => unsub();
  }, [maxItems]);

  const items = useMemo(
    () => reviews.map((r, i) => ({ key: r.id || `rev-${i}`, ...r, src: r.url })),
    [reviews]
  );

  // Intersection Observer for video autoplay
  useEffect(() => {
    const onEnter = async (video, card) => {
      if (!video) return;
      if (!video.dataset.loaded) {
        video.src = video.dataset.src;
        video.dataset.loaded = "1";
      }
      card?.classList.add("is-playing");
      video.muted = true; video.loop = true; video.playsInline = true;
      try { await video.play(); } catch {}
    };
    const onLeave = (video, card) => {
      if (!video) return;
      card?.classList.remove("is-playing");
      video.pause(); video.removeAttribute("src"); delete video.dataset.loaded; video.load();
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const idx = Number(entry.target.dataset.index);
        const v = vidsRef.current[idx];
        const c = cardsRef.current[idx];
        if (entry.isIntersecting) onEnter(v, c); else onLeave(v, c);
      });
    }, { threshold });

    vidsRef.current.forEach((v) => v && io.observe(v));
    return () => io.disconnect();
  }, [threshold, items.length]);

  // Autoplay / automatic scrolling
  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || items.length === 0) return;

    const scrollNext = () => {
      const firstCard = cardsRef.current[0];
      if (!firstCard) return;

      const scrollDistance =
        firstCard.offsetWidth + parseFloat(getComputedStyle(carousel).gap || "0");
      const maxScrollLeft = carousel.scrollWidth - carousel.clientWidth;

      if (carousel.scrollLeft >= maxScrollLeft) {
        carousel.scrollLeft = 0;
      } else {
        carousel.scrollLeft += scrollDistance;
      }
    };

    let autoplayTimer = setInterval(scrollNext, AUTOPLAY_INTERVAL);

    const pauseAutoplay = () => clearInterval(autoplayTimer);
    const resumeAutoplay = () => {
      pauseAutoplay();
      autoplayTimer = setInterval(scrollNext, AUTOPLAY_INTERVAL);
    };

    carousel.addEventListener("mouseenter", pauseAutoplay);
    carousel.addEventListener("mouseleave", resumeAutoplay);
    carousel.addEventListener("touchstart", pauseAutoplay);
    carousel.addEventListener("touchend", resumeAutoplay);

    return () => {
      pauseAutoplay();
      carousel.removeEventListener("mouseenter", pauseAutoplay);
      carousel.removeEventListener("mouseleave", resumeAutoplay);
      carousel.removeEventListener("touchstart", pauseAutoplay);
      carousel.removeEventListener("touchend", resumeAutoplay);
    };
  }, [items.length]);

  const toggleSound = (i) => {
    const v = vidsRef.current[i];
    if (!v) return;
    v.muted = !v.muted;
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <section
      id="customer-reviews"
      className="reviews-section"
      aria-labelledby="customer-reviews-heading"
    >
      <div className="reviews-header">
        <h2 id="customer-reviews-heading" className="reviews-title">{sectionTitle}</h2>
        {sectionSubtitle && <p className="reviews-subtitle">{sectionSubtitle}</p>}
      </div>

      <div
        className="reviews-carousel stagger-grid is-visible"
        ref={carouselRef}
        role="region"
        aria-label="Customer video reviews of DOR Dress On Rent"
      >
        {items.map((it, i) => {
          const who = it.name ? `${it.name}'s` : "Customer";
          const label = `${who} video review of DOR Dress On Rent`;
          return (
            <article
              key={it.key}
              className="review-card reveal-item"
              ref={(el) => (cardsRef.current[i] = el)}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="review-frame">
                <video
                  ref={(el) => (vidsRef.current[i] = el)}
                  data-index={i}
                  data-src={it.src}
                  preload="none"
                  muted
                  loop
                  playsInline
                  poster={it.poster || undefined}
                  aria-label={label}
                  title={label}
                />
                <button
                  type="button"
                  className="review-soundtap"
                  aria-label={`Toggle sound: ${label}`}
                  onClick={() => toggleSound(i)}
                />
                <div className="review-badge" aria-hidden="true">Tap for sound</div>
              </div>

              {(it.name || it.rating) && (
                <div className="review-meta">
                  {it.name && <span className="review-name">{it.name}</span>}
                  {it.rating && (
                    <span className="review-rating">
                      <Stars value={it.rating} />
                      <em>{Number(it.rating).toFixed(1)}</em>
                    </span>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}