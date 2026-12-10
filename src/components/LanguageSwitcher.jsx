import React from "react";
import { Languages } from "lucide-react";

export default function LanguageSwitcher({ lang, onChange, variant = "light" }) {
  return (
    <div
      className={`lang-switcher lang-${variant}`}
      role="group"
      aria-label="Language switch"
    >
      <Languages size={14} className="lang-icon" aria-hidden="true" />
      <button
        type="button"
        className={lang === "en" ? "active" : ""}
        onClick={() => onChange("en")}
        aria-pressed={lang === "en"}
      >
        EN
      </button>
      <button
        type="button"
        className={lang === "hi" ? "active" : ""}
        onClick={() => onChange("hi")}
        aria-pressed={lang === "hi"}
      >
        हिंदी
      </button>
    </div>
  );
}
