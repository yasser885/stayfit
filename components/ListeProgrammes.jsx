"use client";

import { useState } from "react";
import CarteProgramme from "./CarteProgramme";

const FILTRES = [
  { valeur: "tous", label: "Tous" },
  { valeur: "cardio", label: "Cardio" },
  { valeur: "musculation", label: "Musculation" },
  { valeur: "yoga", label: "Yoga" },
];

// Liste des programmes avec boutons de filtre (état géré par React).
export default function ListeProgrammes({ programmes }) {
  const [filtre, setFiltre] = useState("tous");
  const visibles = programmes.filter((p) => filtre === "tous" || p.filtre === filtre);

  return (
    <>
      <div className="filtres">
        {FILTRES.map((f) => (
          <button
            key={f.valeur}
            className={`filtre${filtre === f.valeur ? " actif" : ""}`}
            onClick={() => setFiltre(f.valeur)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="grille">
        {visibles.map((p) => (
          <CarteProgramme key={p.slug} programme={p} />
        ))}
      </div>
    </>
  );
}
