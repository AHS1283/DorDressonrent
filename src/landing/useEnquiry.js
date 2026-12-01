
import { useState, useCallback } from "react";
import { saveEnquiry } from "../firebaseConfig";

export function useEnquiry(onSent, source = "Website Enquiry Form") {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "Pune",
    lookingFor: "Lehenga",
    occasion: "Lehenga",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const setField = useCallback(
    (key) => (event) => {
      const value = event.target.value;

      setForm((prev) => {
        if (key === "lookingFor" || key === "occasion") {
          return {
            ...prev,
            lookingFor: value,
            occasion: value,
          };
        }

        return {
          ...prev,
          [key]: value,
        };
      });

      setError("");
    },
    []
  );

  const submit = async (event) => {
    event.preventDefault();

    if (isSubmitting) return;

    setError("");

    const enquiry = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      city: form.city,
      lookingFor: form.lookingFor,
      source,
    };

    if (!enquiry.name) {
      setError("Please enter your name.");
      return;
    }

    const phoneDigits = enquiry.phone.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      setError("Please enter a valid mobile number.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Save enquiry to Firebase Firestore.
      // No WhatsApp redirect, no new tab, no external navigation.
      await saveEnquiry(enquiry);

      // Show Thank You message on the same page.
      if (typeof onSent === "function") {
        onSent();
      }
    } catch (err) {
      console.error("DOR enquiry submission failed:", err);

      setError(
        "Your enquiry could not be submitted. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    form,
    setField,
    submit,
    isSubmitting,
    error,
  };
}
