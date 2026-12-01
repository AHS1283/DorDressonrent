import React, { useState } from "react";
import { Brand, Branded } from "./Brand";
import { faqs } from "./data";
import "./Faq.css";

export default function Faq() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section className="dor-faq dor-section">
      <div className="dor-section-heading">
        <div>
          <span className="dor-kicker">GOOD TO KNOW ABOUT <Brand /></span>
          <h2>A few things<br /><em>you might wonder.</em></h2>
        </div>
        <p>Still have a question? The <Brand /> team is just a message away.</p>
      </div>
      <div className="dor-faq-list">
        {faqs.map(([q, a], index) => (
          <div className={`dor-faq-item ${openFaq === index ? "open" : ""}`} key={q}>
            <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
              <span><Branded text={q} /></span>
              <b>{openFaq === index ? "−" : "+"}</b>
            </button>
            {openFaq === index && <p><Branded text={a} /></p>}
          </div>
        ))}
      </div>
    </section>
  );
}
