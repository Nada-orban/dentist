// Button that switches the whole site between English and Arabic.
// tone="light": for light backgrounds, tone="dark": for dark backgrounds / photos.
import React from "react";
import { useRouter } from "next/router";
import { FaGlobe } from "react-icons/fa";

export default function LanguageSwitcher({ tone = "light", className = "" }) {
  const router = useRouter();
  const { locale = "en", pathname, query, asPath } = router;
  const next = locale === "ar" ? "en" : "ar";

  const switchTo = () => {
    // Remember the choice, so the site opens in this language next time.
    document.cookie = `NEXT_LOCALE=${next}; path=/; max-age=31536000; SameSite=Lax`;
    router.push({ pathname, query }, asPath, { locale: next });
  };

  const colors =
    tone === "dark"
      ? "border-white/40 text-white hover:border-primary-color hover:text-primary-color"
      : "border-main-color/25 text-main-color hover:border-primary-color hover:text-primary-color";

  return (
    <button
      type="button"
      onClick={switchTo}
      lang={next}
      aria-label={next === "ar" ? "التبديل إلى اللغة العربية" : "Switch to English"}
      className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${colors} ${className}`}
    >
      <FaGlobe size={13} aria-hidden="true" />
      {next === "ar" ? "العربية" : "English"}
    </button>
  );
}
