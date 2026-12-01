
import React, { useCallback, useEffect, useState } from "react";
import { Brand } from "./Brand";
import { useEnquiry } from "./useEnquiry";
import "./dor-theme.css";
import "./EnquiryForm.css";

/* ==========================================
   SLIDER IMAGES
========================================== */

const leadImages = [
  {
    id: 1,
    title: "The Bridal Edit",
    subtitle: "Elegant Lehengas for unforgettable celebrations",
    category: "WOMEN · LEHENGA",
    image:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 2,
    title: "The Gown Edit",
    subtitle: "Make every special occasion a beautiful memory",
    category: "WOMEN · GOWN",
    image:
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 3,
    title: "The Royal Edit",
    subtitle: "Traditional styles for a distinguished look",
    category: "MEN · SHERWANI",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85",
  },
  {
    id: 4,
    title: "The Classic Edit",
    subtitle: "Sharp suits and timeless occasion wear",
    category: "MEN · SUIT",
    image:
      "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=85",
    fallback:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?auto=format&fit=crop&w=1200&q=85",
  },
];

/* ==========================================
   IMAGE SLIDER
========================================== */

function LeadImageSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [imageSrc, setImageSrc] = useState(leadImages[0].image);

  const currentSlide = leadImages[activeSlide];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % leadImages.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setImageSrc(currentSlide.image);
  }, [currentSlide]);

  const showPrevious = () => {
    setActiveSlide((current) =>
      current === 0 ? leadImages.length - 1 : current - 1
    );
  };

  const showNext = () => {
    setActiveSlide((current) =>
      (current + 1) % leadImages.length
    );
  };

  return (
    <div className="dor-lead-visual">
      <img
        key={currentSlide.id}
        className="dor-lead-visual-image"
        src={imageSrc}
        alt={currentSlide.title}
        onError={(event) => {
          if (event.currentTarget.src !== currentSlide.fallback) {
            event.currentTarget.src = currentSlide.fallback;
          }
        }}
      />

      <div className="dor-lead-visual-overlay" />

      <div className="dor-lead-visual-caption">
        DOR · THE STYLE EDIT
      </div>

      <div className="dor-slider-category">
        {currentSlide.category}
      </div>

      <div className="dor-lead-visual-content">
        <span className="dor-lead-visual-kicker">
          DRESS ON RENT · THE DOR EDIT
        </span>

        <h2>
          {currentSlide.title}
          <br />
          <em>Your moment. Your style.</em>
        </h2>

        <p>{currentSlide.subtitle}</p>

        <div className="dor-lead-visual-divider" />

        <div className="dor-lead-visual-bottom">
          <span className="dor-lead-visual-star">✦</span>

          <div>
            <strong>Let's style your next moment.</strong>
            <small>Personal outfit assistance from DOR</small>
          </div>
        </div>
      </div>

      <div className="dor-slider-controls">
        <button
          type="button"
          className="dor-slider-arrow"
          onClick={showPrevious}
          aria-label="Previous image"
        >
          ‹
        </button>

        <div className="dor-slider-dots">
          {leadImages.map((slide, index) => (
            <button
              type="button"
              key={slide.id}
              className={`dor-slider-dot ${
                activeSlide === index ? "active" : ""
              }`}
              onClick={() => setActiveSlide(index)}
              aria-label={`Show image ${index + 1}`}
              aria-current={activeSlide === index ? "true" : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          className="dor-slider-arrow"
          onClick={showNext}
          aria-label="Next image"
        >
          ›
        </button>
      </div>
    </div>
  );
}

/* ==========================================
   SUCCESS CHECK ICON
========================================== */

function CheckIcon() {
  return (
    <svg viewBox="0 0 52 52" aria-hidden="true">
      <circle
        cx="26"
        cy="26"
        r="24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M14 27 L22 35 L39 17"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* ==========================================
   CALL BUTTON
========================================== */

function CallNowButton() {
  return (
    <a
      href="tel:+918698797007"
      className="dor-call-now"
      aria-label="Call Dress On Rent at +91 86987 97007"
    >
      <span className="dor-call-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path
            d="M7 3.5H5.5C4.4 3.5 3.5 4.4 3.5 5.5C3.5 13.8 10.2 20.5 18.5 20.5C19.6 20.5 20.5 19.6 20.5 18.5V17C20.5 16.4 20.1 15.9 19.5 15.7L15.9 14.5C15.3 14.3 14.7 14.5 14.3 15L13.1 16.5C10.7 15.4 8.6 13.3 7.5 10.9L9 9.7C9.5 9.3 9.7 8.7 9.5 8.1L8.3 4.5C8.1 3.9 7.6 3.5 7 3.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      <span className="dor-call-text">
        <strong>Prefer talking to us?</strong>
        <small>Call our team directly</small>
      </span>

      <span className="dor-call-number">
        +91 86987 97007
      </span>

      <span className="dor-call-arrow" aria-hidden="true">
        ↗
      </span>
    </a>
  );
}

/* ==========================================
   FORM FIELDS
========================================== */

function EnquiryFields({
  form,
  setField,
  submit,
  isSubmitting,
  error,
  variant,
}) {
  const popup = variant === "popup";

  return (
    <form
      className={popup ? "dor-popup-form" : "dor-common-form"}
      onSubmit={submit}
    >
      <label>
        Your name
        <input
          required
          type="text"
          value={form.name}
          onChange={setField("name")}
          placeholder="Enter your name"
          autoComplete="name"
          maxLength={80}
        />
      </label>

      <label>
        WhatsApp number
        <input
          required
          type="tel"
          inputMode="tel"
          pattern="[0-9+ \-]{10,15}"
          value={form.phone}
          onChange={setField("phone")}
          placeholder="10-digit mobile number"
          autoComplete="tel"
          maxLength={15}
        />
      </label>

      <div className={popup ? "dor-popup-row" : "dor-form-row"}>
        <label>
          Preferred city
          <select
            value={form.city}
            onChange={setField("city")}
            required
          >
            <option value="Pune">Pune</option>
            <option value="Nagpur">Nagpur</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label>
          Looking For
          <select
            value={form.lookingFor}
            onChange={setField("lookingFor")}
            required
          >
            <option value="Lehenga">Lehenga</option>
            <option value="Tail Gown">Tail Gown</option>
            <option value="Maternity Gown">Maternity Gown</option>
            <option value="Designer Gown">Designer Gown</option>
            <option value="Sherwani">Sherwani</option>
            <option value="Blazer">Blazer</option>
            <option value="Jodhpuri">Jodhpuri</option>
            <option value="Suit">Suit</option>
            <option value="Other">Other</option>
          </select>
        </label>
      </div>

      {error && (
        <p
          className={popup ? "dor-popup-error" : "dor-lead-error"}
          role="alert"
        >
          {error}
        </p>
      )}

      <button
        className="dor-btn dor-btn-dark dor-submit"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Saving your enquiry..." : "Submit Enquiry"}

        {!isSubmitting && <span aria-hidden="true">↗</span>}
      </button>

      <CallNowButton />

      {!popup && (
        <small className="dor-privacy">
          Your details are submitted to DOR. Our team will
          contact you shortly.
        </small>
      )}
    </form>
  );
}

/* ==========================================
   LEAD SUCCESS
========================================== */

function LeadSuccess() {
  return (
    <div className="dor-lead-success" role="status">
      <div className="dor-lead-success-icon">
        <CheckIcon />
      </div>

      <span className="dor-lead-success-tag">
        ENQUIRY RECEIVED
      </span>

      <h3>Thank You for Contacting DOR!</h3>

      <p>
        Your enquiry has been submitted successfully.
        Our team will contact you shortly on your registered
        mobile number to help you find the perfect outfit
        for your special moment.
      </p>

      <div className="dor-lead-success-note">
        <Brand />
        <span>
          Thank you for choosing Dress On Rent.
          We look forward to styling you!
        </span>
      </div>
    </div>
  );
}

/* ==========================================
   POPUP SUCCESS
========================================== */

function PopupSuccess({ onClose }) {
  return (
    <div className="dor-popup-success" role="status">
      <div className="dor-success-header">
        <span className="dor-popup-kicker">
          <Brand /> — DRESS ON RENT
        </span>

        <div className="dor-success-check">
          <CheckIcon />
        </div>

        <h2>Thank You!</h2>

        <p className="dor-success-subtitle">
          Your enquiry has been received successfully.
        </p>
      </div>

      <div className="dor-success-content">
        <span className="dor-success-tag">
          ENQUIRY RECEIVED
        </span>

        <h3>Your perfect look is just a step away.</h3>

        <p>
          Our team has received your enquiry and will
          contact you shortly on your registered mobile
          number. We look forward to helping you find
          your perfect outfit.
        </p>

        <div className="dor-success-note">
          <Brand />
          <span>
            Thank you for choosing Dress On Rent.
            We look forward to styling you!
          </span>
        </div>

        <button
          type="button"
          className="dor-success-button"
          onClick={onClose}
        >
          Continue Browsing
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}

/* ==========================================
   MAIN ENQUIRY COMPONENT
========================================== */

export default function EnquiryForm({
  variant = "lead",
  onClose,
}) {
  const [success, setSuccess] = useState(false);

  const isPopup = variant === "popup";

  const handleSuccess = useCallback(() => {
    setSuccess(true);
  }, []);

  const {
    form,
    setField,
    submit,
    isSubmitting,
    error,
  } = useEnquiry(
    handleSuccess,
    isPopup ? "Website Popup" : "Website Lead Form"
  );

  /* POPUP VERSION - UNCHANGED */

  if (isPopup) {
    return (
      <div className="dor-popup-content">
        {!success ? (
          <>
            <div className="dor-popup-head">
              <span className="dor-popup-kicker">
                <Brand dark /> — DRESS ON RENT
              </span>

              <h2 id="dor-popup-title">
                Find the look <em>for your moment.</em>
              </h2>

              <p>
                Share your details and the{" "}
                <Brand dark /> team will help you
                find the right outfit.
              </p>
            </div>

            <EnquiryFields
              form={form}
              setField={setField}
              submit={submit}
              isSubmitting={isSubmitting}
              error={error}
              variant="popup"
            />

            <button
              type="button"
              className="dor-popup-skip"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Just browse the collection
            </button>
          </>
        ) : (
          <PopupSuccess onClose={onClose} />
        )}
      </div>
    );
  }

  /* LEAD FORM WITH AUTO IMAGE SLIDER */

  return (
    <section className="dor-lead-section" id="enquire">
      <LeadImageSlider />

      <div className="dor-lead-form">
        {!success ? (
          <>
            <span className="dor-form-kicker">
              ✦ &nbsp; LET'S CONNECT
            </span>

            <h3>
              Find your perfect <Brand /> look
            </h3>

            <p>
              Tell us a little about what you're looking for.
              Our team will help you find the right outfit.
            </p>

            <EnquiryFields
              form={form}
              setField={setField}
              submit={submit}
              isSubmitting={isSubmitting}
              error={error}
              variant="lead"
            />
          </>
        ) : (
          <LeadSuccess />
        )}
      </div>
    </section>
  );
}
