// Ajoute le préfixe du site (GitHub Pages) devant les chemins d'images utilisés en CSS.
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function asset(chemin) {
  return `${base}/${chemin}`;
}

export function fond(chemin) {
  return { "--img": `url('${asset(chemin)}')` };
}
