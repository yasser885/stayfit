import programmes from "../data/programmes.json";

export function tousLesProgrammes() {
  return programmes;
}

export function trouverProgramme(slug) {
  return programmes.find((p) => p.slug === slug);
}
