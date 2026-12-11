"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export default function Header() {
  const [ouvert, setOuvert] = useState(false);
  const chemin = usePathname();
  const fermer = () => setOuvert(false);

  return (
    <header className="header">
      <nav className={`menu${ouvert ? " ouvert" : ""}`}>
        <Link
          href="/programmes/"
          className={chemin.startsWith("/programmes") ? "actif" : ""}
          onClick={fermer}
        >
          Programmes
        </Link>
        <Link href="/#tarifs" onClick={fermer}>Tarifs</Link>
        <Link
          href="/contact/"
          className={chemin.startsWith("/contact") ? "actif" : ""}
          onClick={fermer}
        >
          Contact
        </Link>
      </nav>

      <Link href="/" className="logo" onClick={fermer}>STAYFIT</Link>

      <Link href="/contact/" className="bouton bouton-clair bouton-petit header-bouton">
        S'inscrire
      </Link>

      <button
        className={`burger${ouvert ? " ouvert" : ""}`}
        aria-label="Ouvrir le menu"
        aria-expanded={ouvert}
        onClick={() => setOuvert(!ouvert)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </header>
  );
}
