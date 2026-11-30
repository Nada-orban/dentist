const withVideos = require("next-videos");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Lets a second copy of the site run with its own cache folder (used for testing). Normally unused.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Two languages. English has the normal addresses (/contact), Arabic gets a /ar prefix (/ar/contact).
  // To make Arabic the main language instead, swap defaultLocale to "ar".
  i18n: {
    locales: ["en", "ar"],
    defaultLocale: "en",
  },
};

module.exports = withVideos(nextConfig);
