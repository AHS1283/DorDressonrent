
import React from "react";
import { Brand } from "./Brand";
import { benefits } from "./data";
import "./Benefits.css";

// Existing local images - unchanged
import benefitLehenga from "../assets/images/b.png";
import benefitGown from "../assets/images/b2.png";
import benefitBridal from "../assets/images/b3.png";

import chooseLook from "../assets/images/first.png";
import wearCelebrate from "../assets/images/second.png";
import returnOutfit from "../assets/images/third.png";

const benefitImages = [
  {
    image: benefitLehenga,
    alt: "Elegant designer lehenga",
  },
  {
    image: benefitGown,
    alt: "Elegant designer gown",
  },
  {
    image: benefitBridal,
    alt: "Luxury traditional bridal outfit",
  },
];

const steps = [
  {
    number: "01",
    title: "Choose Your Look",
    description:
      "Explore our beautiful collection and find the perfect outfit for your special occasion.",
    image: chooseLook,
    tag: "EXPLORE",
  },
  {
    number: "02",
    title: "Wear & Celebrate",
    description:
      "Wear your favourite designer outfit and make your special moments unforgettable.",
    image: wearCelebrate,
    tag: "CELEBRATE",
  },
  {
    number: "03",
    title: "Return With Ease",
    description:
      "Return your outfit hassle-free. We take care of the cleaning.",
    image: returnOutfit,
    tag: "RELAX",
  },
];

export default function Benefits() {
  return (
    <section
      className="dor-benefits dor-section"
      id="how-it-works"
    >
      <div className="dor-benefits-inner">

        {/* Benefits Heading */}
        <div className="dor-benefits-heading">
          <div className="dor-benefits-heading-copy">
            <span className="dor-kicker">
              THE <Brand /> EXPERIENCE
            </span>

            <h2>
              More style.
              <br />
              <em>Less to worry about.</em>
            </h2>
          </div>

          <div className="dor-benefits-intro">
            <span className="dor-benefits-intro-mark">✳</span>

            <p>
              Your favourite designer looks, without
              the commitment of owning them.
              Just rent, wear and celebrate.
            </p>
          </div>
        </div>

        {/* Benefits Image Cards */}
        <div className="dor-benefit-grid">
          {benefits.map(([icon, title, body], index) => {
            const visual =
              benefitImages[index % benefitImages.length];

            return (
              <article
                className={`dor-benefit dor-benefit-${index + 1}`}
                key={title}
              >
                <div className="dor-benefit-image">
                  <img
                    src={visual.image}
                    alt={visual.alt}
                    loading="lazy"
                  />

                  <span className="dor-benefit-image-number">
                    0{index + 1}
                  </span>

                  <span className="dor-benefit-image-icon">
                    {icon}
                  </span>

                  <div className="dor-benefit-image-overlay" />
                </div>

                <div className="dor-benefit-content">
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>

                <span className="dor-benefit-bottom-line" />
              </article>
            );
          })}
        </div>

        {/* How It Works - Timeline Design */}
        <div className="dor-journey">

          <div className="dor-journey-heading">
            <div>
              <span className="dor-journey-eyebrow">
                THE ART OF RENTING
              </span>

              <h3>
                Your style journey.
                <em> Made effortless.</em>
              </h3>

              <p className="dor-journey-subtitle">
                Three simple steps to your perfect occasion look.
              </p>
            </div>

            <span className="dor-journey-decoration">✳</span>
          </div>

          {/* Timeline */}
          <div className="dor-timeline">

            {steps.map((step, index) => (
              <article
                className={`dor-timeline-step dor-timeline-step-${index + 1}`}
                key={step.number}
              >
                <div className="dor-timeline-number">
                  {step.number}
                </div>

                <div className="dor-timeline-image">
                  <img
                    src={step.image}
                    alt={step.title}
                    loading="lazy"
                  />
                  <span className="dor-timeline-tag">
                    {step.tag}
                  </span>
                </div>

                <div className="dor-timeline-content">
                  <span className="dor-timeline-label">
                    STEP {step.number}
                  </span>

                  <h4>{step.title}</h4>

                  <p>{step.description}</p>
                </div>

                {index !== steps.length - 1 && (
                  <span
                    className="dor-timeline-connector"
                    aria-hidden="true"
                  />
                )}
              </article>
            ))}

          </div>

          <div className="dor-journey-footer">
            <span>
              YOUR MOMENT. YOUR LOOK. YOUR WAY.
            </span>

            <span className="dor-journey-footer-star">
              ✳
            </span>
          </div>

        </div>
      </div>
    </section>
  );
}
