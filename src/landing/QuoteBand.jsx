import React from "react";
import { Brand } from "./Brand";
import "./QuoteBand.css";

export default function QuoteBand() {
  return (
    <section className="dor-quote-band">
      <span className="dor-kicker">A LITTLE MORE MAGIC, A LOT LESS SPEND</span>
      <h2>Why buy for one day<br />when you can <em>rent the moment</em> at <Brand />?</h2>
      <p>More possibilities in your wardrobe. More memories in your camera roll.</p>
    </section>
  );
}
