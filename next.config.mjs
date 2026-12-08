import path from "node:path";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
    // Plafond à 1920 px : plus de variantes 3840 px (≈ 4× plus lourdes, quasi invisibles à l'écran).
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    remotePatterns: [],
  },
  // Fichiers de traduction (locales/*.yml) lus comme des objets JS : voir lib/i18n/.
  webpack(config) {
    config.module.rules.push({ test: /\.ya?ml$/, use: path.resolve("lib/i18n/yaml-loader.js") });
    return config;
  },
  // Anciennes pages missions (avant la nouvelle plaquette, déc. 2026) redirigées vers les nouveaux métiers.
  async redirects() {
    return [
      { source: "/nos-missions/conception", destination: "/nos-missions/maitrise-oeuvre", permanent: true },
      { source: "/nos-missions/execution", destination: "/nos-missions/maitrise-oeuvre", permanent: true },
      { source: "/nos-missions/pilotage", destination: "/nos-missions/conseil", permanent: true },
      { source: "/culture", destination: "/engagement", permanent: true },
    ];
  },
};

export default nextConfig;
