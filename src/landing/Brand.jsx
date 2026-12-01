import React from "react";

// Brand name: coloured and bold, no underline. Use dark on wine backgrounds.
export function Brand({ dark = false }) {
  return <span className={`dor-brand${dark ? " on-dark" : ""}`}>DOR</span>;
}

// Styles every "DOR" found inside a plain text string.
export function Branded({ text, dark = false }) {
  return text.split(/(DOR)/g).map((part, i) =>
    part === "DOR" ? <Brand dark={dark} key={i} /> : part
  );
}
