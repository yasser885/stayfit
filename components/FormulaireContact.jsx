"use client";

import { useState } from "react";

const PROGRAMMES = [
  "Perte de poids",
  "HIIT express",
  "Prise de muscle",
  "Muscu à la maison",
  "Remise en forme douce",
  "Yoga et respiration",
];
const NIVEAUX = ["Débutant", "Intermédiaire", "Avancé"];
const VIDE = { nom: "", email: "", programme: "", niveau: "", message: "" };

function verifier(valeurs) {
  const erreurs = {};
  ["nom", "email", "programme", "niveau"].forEach((champ) => {
    if (valeurs[champ].trim() === "") erreurs[champ] = "Ce champ est obligatoire.";
  });
  if (!erreurs.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeurs.email.trim())) {
    erreurs.email = "Cette adresse e-mail n'est pas valide.";
  }
  return erreurs;
}

export default function FormulaireContact() {
  const [valeurs, setValeurs] = useState(VIDE);
  const [erreurs, setErreurs] = useState({});
  const [envoye, setEnvoye] = useState(false);

  const changer = (e) => setValeurs({ ...valeurs, [e.target.name]: e.target.value });

  const envoyer = (e) => {
    e.preventDefault();
    const nouvellesErreurs = verifier(valeurs);
    setErreurs(nouvellesErreurs);
    if (Object.keys(nouvellesErreurs).length === 0) {
      setValeurs(VIDE);
      setEnvoye(true);
    } else {
      setEnvoye(false);
    }
  };

  return (
    <form className="formulaire" onSubmit={envoyer} noValidate>
      <div className="champ">
        <label htmlFor="nom">Nom complet</label>
        <input type="text" id="nom" name="nom" placeholder="Yasser Tabya"
               value={valeurs.nom} onChange={changer} required />
        <span className="erreur">{erreurs.nom}</span>
      </div>

      <div className="champ">
        <label htmlFor="email">Adresse e-mail</label>
        <input type="email" id="email" name="email" placeholder="yasser@exemple.com"
               value={valeurs.email} onChange={changer} required />
        <span className="erreur">{erreurs.email}</span>
      </div>

      <div className="champ">
        <label htmlFor="programme">Programme</label>
        <select id="programme" name="programme" value={valeurs.programme} onChange={changer} required>
          <option value="">Choisis un programme</option>
          {PROGRAMMES.map((p) => <option key={p}>{p}</option>)}
        </select>
        <span className="erreur">{erreurs.programme}</span>
      </div>

      <div className="champ">
        <label htmlFor="niveau">Ton niveau</label>
        <select id="niveau" name="niveau" value={valeurs.niveau} onChange={changer} required>
          <option value="">Choisis ton niveau</option>
          {NIVEAUX.map((n) => <option key={n}>{n}</option>)}
        </select>
        <span className="erreur">{erreurs.niveau}</span>
      </div>

      <div className="champ champ-large">
        <label htmlFor="message">Un message pour ton coach (facultatif)</label>
        <textarea id="message" name="message" rows="5"
                  placeholder="Tes disponibilités, une blessure passée, tes questions..."
                  value={valeurs.message} onChange={changer}></textarea>
      </div>

      <button type="submit" className="bouton bouton-large">Envoyer ma demande</button>

      {envoye && (
        <p className="message-succes">Demande envoyée. Un coach te répond sous 24 heures.</p>
      )}
    </form>
  );
}
