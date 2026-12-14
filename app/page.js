import Link from "next/link";
import Compteur from "../components/Compteur";
import CarteProgramme from "../components/CarteProgramme";
import { tousLesProgrammes } from "../lib/programmes";
import { fond } from "../lib/asset";

const ETAPES = [
  { titre: "Choisis ton objectif", texte: "Perdre du poids, prendre du muscle ou te détendre : chaque programme a un but précis." },
  { titre: "Suis ta semaine", texte: "Ton planning te dit quoi faire chaque jour, avec les séries, les répétitions et les temps de repos." },
  { titre: "Progresse avec ton coach", texte: "Toutes les deux semaines, ton coach ajuste le programme selon tes résultats." },
];

const COACHS = [
  { nom: "Sarah Benali", specialite: "Cardio et perte de poids", photo: "coach-1.jpg" },
  { nom: "Karim Idrissi", specialite: "Musculation et force", photo: "coach-2.jpg" },
  { nom: "Léa Martin", specialite: "Yoga et mobilité", photo: "coach-3.jpg" },
];

const TARIFS = [
  { nom: "Débutant", prix: "19 €", avantages: ["1 programme au choix", "Un bilan par mois", "Accès à la communauté"] },
  { nom: "Intermédiaire", prix: "39 €", vedette: true,
    avantages: ["Tous les programmes", "Un bilan toutes les deux semaines", "Conseils alimentaires"] },
  { nom: "Premium", prix: "69 €", avantages: ["Un coach rien que pour toi", "Séances en visio", "Plan alimentaire sur mesure"] },
];

const MIS_EN_AVANT = ["perte", "muscle", "forme"];

export default function Accueil() {
  const programmes = tousLesProgrammes();
  const misEnAvant = MIS_EN_AVANT.map((slug) => programmes.find((p) => p.slug === slug));
  const seances = programmes.reduce((total, p) => total + p.seances.length, 0);

  return (
    <>
      {/* ACCUEIL : le cadran de chronomètre */}
      <section className="hero">
        <svg className="cadran" viewBox="0 0 600 600" aria-hidden="true">
          <circle className="graduations" cx="300" cy="300" r="280" pathLength="600" />
          <circle className="graduations-longues" cx="300" cy="300" r="280" pathLength="600" />
          <circle className="cadran-fond" cx="300" cy="300" r="250" />
          <circle className="cadran-progression" cx="300" cy="300" r="250" />
        </svg>

        <div className="hero-contenu">
          <h1>Entraîne&#8209;toi<br />avec un plan</h1>
          <p className="hero-texte">
            Chaque séance est prévue, chaque exercice est expliqué.
            Tu n'as plus qu'à suivre ta semaine.
          </p>
          <div className="hero-boutons">
            <Link href="/programmes/" className="bouton bouton-clair">Choisir mon programme</Link>
            <a href="#methode" className="bouton bouton-contour-clair">Comment ça marche</a>
          </div>
        </div>
      </section>

      {/* CHIFFRES (calculés depuis les données) */}
      <section className="chiffres">
        <div className="chiffre"><p><Compteur cible={programmes.length} /></p><span>programmes</span></div>
        <div className="chiffre"><p><Compteur cible={seances} /></p><span>séances détaillées</span></div>
        <div className="chiffre"><p><Compteur cible={COACHS.length} /></p><span>coachs</span></div>
        <div className="chiffre"><p><Compteur cible={20} /> min</p><span>pour la plus courte</span></div>
      </section>

      {/* LA MÉTHODE */}
      <section className="section" id="methode">
        <h2 className="titre-section">Trois étapes, c'est tout</h2>
        <ol className="etapes">
          {ETAPES.map((etape, i) => (
            <li className="etape" key={etape.titre}>
              <span className="etape-numero">{i + 1}</span>
              <h3>{etape.titre}</h3>
              <p>{etape.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* PROGRAMMES MIS EN AVANT */}
      <section className="section section-craie">
        <h2 className="titre-section">Choisis ton objectif</h2>
        <div className="grille">
          {misEnAvant.map((p) => <CarteProgramme key={p.slug} programme={p} />)}
        </div>
        <Link href="/programmes/" className="bouton bouton-centre">
          Voir les {programmes.length} programmes
        </Link>
      </section>

      {/* COACHS */}
      <section className="section">
        <h2 className="titre-section">Tes coachs</h2>
        <div className="grille grille-coachs">
          {COACHS.map((c) => (
            <div className="coach" key={c.nom}>
              <div className="coach-photo" style={fond(`images/${c.photo}`)}></div>
              <h3>{c.nom}</h3>
              <p>{c.specialite}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TARIFS */}
      <section className="section section-craie" id="tarifs">
        <h2 className="titre-section">Une formule pour chacun</h2>
        <div className="grille">
          {TARIFS.map((t) => (
            <div className={`tarif${t.vedette ? " tarif-vedette" : ""}`} key={t.nom}>
              {t.vedette && <p className="etiquette">La plus choisie</p>}
              <h3>{t.nom}</h3>
              <p className="prix">{t.prix}<span> par mois</span></p>
              <ul>
                {t.avantages.map((a) => <li key={a}>{a}</li>)}
              </ul>
              <Link href="/contact/" className={`bouton ${t.vedette ? "bouton-clair" : "bouton-contour"}`}>
                Choisir {t.nom}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* APPEL À L'ACTION */}
      <section className="appel">
        <h2>Ta première semaine est offerte</h2>
        <p>Sans engagement. Tu arrêtes quand tu veux.</p>
        <Link href="/contact/" className="bouton bouton-clair">Commencer gratuitement</Link>
      </section>
    </>
  );
}
