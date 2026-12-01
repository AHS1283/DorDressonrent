
import React, {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  POPUP_DELAY_MS,
  POPUP_SHOW_ONCE_PER_SESSION,
} from "./data";

import EnquiryForm from "./EnquiryForm";
import "./PopupEnquiry.css";

const SESSION_KEY = "dorPopupSeen";

function alreadySeen() {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    // Session storage may be unavailable.
  }
}

export default function PopupEnquiry() {
  const [open, setOpen] = useState(false);
  const cardRef = useRef(null);

  const close = useCallback(() => {
    setOpen(false);

    if (POPUP_SHOW_ONCE_PER_SESSION) {
      markSeen();
    }
  }, []);

  useEffect(() => {
    if (POPUP_SHOW_ONCE_PER_SESSION && alreadySeen()) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, POPUP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        close();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    cardRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className="dor-popup"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          close();
        }
      }}
    >
      <div
        className="dor-popup-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dor-popup-title"
        tabIndex={-1}
        ref={cardRef}
      >
        <button
          type="button"
          className="dor-popup-close"
          aria-label="Close enquiry form"
          onClick={close}
        >
          ×
        </button>

        <EnquiryForm
          variant="popup"
          onClose={close}
        />
      </div>
    </div>
  );
}
