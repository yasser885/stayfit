/** @type {import('next').NextConfig} */
// Site 100 % statique : "next build" génère le dossier "out/", déployable sur GitHub Pages.
// Pour GitHub Pages dans un dépôt "stayfit" : NEXT_PUBLIC_BASE_PATH=/stayfit npm run build
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

module.exports = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};
