
import React from "react";
import { Branded } from "./Brand";
import { marqueeItems } from "./data";
import "./Marquee.css";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section
      className="dor-marquee"
      aria-label="DOR collection highlights"
    >
      <div className="dor-marquee-track">
        {items.map((item, i) => (
          <React.Fragment key={i}>
            <span className="dor-marquee-text">
              <Branded text={item} dark />
            </span>

            <span className="dor-marquee-star" aria-hidden="true">
              ✦
            </span>
          </React.Fragment>
        ))}
      </div>
    </section>
  );
}
