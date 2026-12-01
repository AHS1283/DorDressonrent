// CollaborationSection.js — Soft Luxury (matches HomePage.css)
// 4-up native videos, autoplay muted on view, tap to unmute, CTA -> Instagram
// SEO: descriptive heading, landmark (aria-labelledby), labelled videos and links

import React, { useEffect, useMemo, useRef } from "react";
import "./CollaborationSection.css";

export default function CollaborationSection({
  sectionTitle = "Our Creator Collaborations",
  sectionSubtitle = "Influencers and creators wearing DOR Dress On Rent outfits ✦",
  videos = [
    { src: "/video5.mp4", ig: "https://www.instagram.com/reel/DCoW9e1yVwM/?igsh=MWExMXRjazZ1eXB5ZA==" },
    { src: "/Video-682.mp4", ig: "https://www.instagram.com/reel/DPjEUKmDOsj/?igsh=eXlyejRoZHE1ODlk" },
    { src: "/Video-369.mp4", ig: "https://www.instagram.com/reel/DPgJ3BIjd5J/?igsh=cXV0eDZpdDlqZWNr" },
    { src: "/Video-520.mp4", ig: "https://www.instagram.com/reel/DNQwKm3CPeW/?igsh=MTJwN2w2d3hrem84NQ%3D%3D" },
    { src: "/video4.mp4", ig: "https://www.instagram.com/reel/DWNeaXIFfOB/?igsh=N2Jqdmw0YmdldGMw" },
    { src: "/video6.mp4", ig: "https://www.instagram.com/reel/DDPfZg7ybHM/?igsh=dHpndjNpaWxlYTdu" },
    { src: "/video7.mp4", ig: "https://www.instagram.com/reel/CmYLtSmLrvb/?igsh=MTJxeHYyYTF2YzFoaA==" },
    { src: "/video8.mp4", ig: "https://www.instagram.com/reel/C87LtlossI9/?igsh=MTNoMHIyMWpxMmdybg==" },
  ],
  threshold = 0.35, // % visible before play
}) {
  const vidsRef = useRef([]);
  const cardsRef = useRef([]);

  const items = useMemo(
    () => videos.map((v, i) => ({ key: v.src || `vid-${i}`, ...v })),
    [videos]
  );

  useEffect(() => {
    const onEnter = async (video, card) => {
      if (!video) return;
      card?.classList.add("is-playing");

      if (!video.dataset.loaded) {
        video.src = video.dataset.src;
        video.dataset.loaded = "1";
      }
      video.muted = true;       // autoplay-safe
      video.loop = true;
      video.playsInline = true;

      try {
        await video.play();
      } catch {
        // if blocked, user tap will start
      }
    };

    const onLeave = (video, card) => {
      if (!video) return;
      card?.classList.remove("is-playing");
      video.pause();
      video.removeAttribute("src");
      delete video.dataset.loaded;
      video.load(); // release decoder/buffers
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.dataset.index);
          const video = vidsRef.current[idx];
          const card = cardsRef.current[idx];
          if (entry.isIntersecting) onEnter(video, card);
          else onLeave(video, card);
        });
      },
      { root: null, threshold }
    );

    vidsRef.current.forEach((v) => v && io.observe(v));
    return () => io.disconnect();
  }, [threshold]);

  const toggleSound = (i) => {
    const v = vidsRef.current[i];
    if (!v) return;
    v.muted = !v.muted;
    if (v.paused) v.play().catch(() => {});
  };

  return (
    <section
      id="collaboration"
      className="vgrid-section"
      aria-labelledby="collaboration-heading"
    >
      <div className="header-wrapper">
        <h2 id="collaboration-heading" className="section-title">{sectionTitle}</h2>
        {sectionSubtitle && <p className="section-subtitle">{sectionSubtitle}</p>}
      </div>

      <div className="vgrid">
        {items.map((item, i) => {
          // Optional: pass `title` per video for a more specific label
          const label = item.title || `Dress On Rent creator collaboration video ${i + 1}`;
          return (
            <article
              key={item.key}
              className="vcard"
              ref={(el) => (cardsRef.current[i] = el)}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="vframe">
                <video
                  ref={(el) => (vidsRef.current[i] = el)}
                  data-index={i}
                  data-src={item.src}
                  preload="none"
                  muted
                  loop
                  playsInline
                  aria-label={label}
                  title={label}
                  // poster={item.poster || undefined}
                />
                <button
                  type="button"
                  className="soundtap"
                  aria-label={`Toggle sound: ${label}`}
                  onClick={() => toggleSound(i)}
                />
                <div className="badge" aria-hidden="true">Tap for sound</div>
              </div>

              <a
                className="cta"
                href={item.ig}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} — view on Instagram`}
                title="Opens Instagram in a new tab"
              >
                View on Instagram →
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
}