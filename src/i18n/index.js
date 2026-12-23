// Tiny translation helper (no extra library needed).
//   const { t, locale, dir, isArabic } = useT();
//   t("nav.about")                      -> "About" / "من نحن"
//   t("footer.rights", { year: 2026 })  -> replaces {year} in the text
// Texts live in en.js and ar.js. If an Arabic text is missing, the English one is shown.
import { useRouter } from "next/router";
import en from "./en";
import ar from "./ar";
import { useSiteContent } from "../utils/siteContent";

export const LOCALES = ["en", "ar"];
const dictionaries = { en, ar };

export const dirOf = (locale) => (locale === "ar" ? "rtl" : "ltr");

const lookup = (dict, key) => key.split(".").reduce((obj, part) => (obj == null ? obj : obj[part]), dict);

export const translate = (locale, key, vars, edits) => {
  let text = edits?.[`t:${locale}:${key}`];
  if (typeof text !== "string") text = lookup(dictionaries[locale], key);
  if (text == null) text = lookup(dictionaries.en, key);
  if (text == null) return key; // shows the key so a missing text is easy to spot
  if (vars && typeof text === "string") {
    Object.entries(vars).forEach(([name, value]) => {
      text = text.split(`{${name}}`).join(value);
    });
  }
  return text;
};

export function useT() {
  const { locale = "en" } = useRouter();
  const { content } = useSiteContent();
  const t = (key, vars) => translate(locale, key, vars, content);
  const isArabic = locale === "ar";

  return {
    locale,
    dir: dirOf(locale),
    isArabic,
    t,
    // "14:30:00" -> "2:30 PM" / "2:30 م"
    formatTime: (time) => {
      if (!time) return "";
      const [h, m] = `${time}`.split(":");
      const hour = Number(h);
      return `${hour % 12 || 12}:${m} ${hour >= 12 ? t("common.pm") : t("common.am")}`;
    },
    // "2026-12-07" -> "Monday, December 7, 2026" / "الاثنين، ٧ ديسمبر ٢٠٢٦" (digits stay 0-9)
    formatDate: (iso, options = { weekday: "long", year: "numeric", month: "long", day: "numeric" }) => {
      if (!iso) return "";
      return new Date(`${iso}T00:00:00`).toLocaleDateString(isArabic ? "ar-EG-u-nu-latn" : "en-US", options);
    },
    // Years of experience, with the correct Arabic plural.
    experience: (n) => {
      if (!isArabic) return t(n === 1 ? "doctors.expOne" : "doctors.expMany", { n });
      if (n === 1) return t("doctors.expOne");
      if (n === 2) return t("doctors.expTwo");
      return t(n >= 3 && n <= 10 ? "doctors.expFew" : "doctors.expMany", { n });
    },
    // "dentist" -> "طبيب أسنان" (other values are shown as typed)
    specialization: (value) => {
      if (!value) return "";
      return dictionaries[locale].specializations?.[`${value}`.trim().toLowerCase()] ?? value;
    },
  };
}
