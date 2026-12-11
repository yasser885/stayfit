import Link from "next/link";
import { notFound } from "next/navigation";
import CarteProgramme from "../../../components/CarteProgramme";
import { tousLesProgrammes, trouverProgramme } from "../../../lib/programmes";
import { fond } from "../../../lib/asset";

export function generateStaticParams() {
  return tousLesProgrammes().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = trouverProgramme(params.slug);
  return p ? { title: `${p.titre} | StayFit`, description: p.accroche } : {};
}

function BlocSeance({ bloc }) {
  if (bloc.type === "tableau") {
    return (
      <div className="tableau-conteneur">
        <table className="tableau">
          <thead>
            <tr>{bloc.entetes.map((e) => <th key={e}>{e}</th>)}</tr>
          </thead>
          <tbody>
            {bloc.lignes.map((ligne, i) => (
              <tr key={i}>{ligne.map((cellule, j) => <td key={j}>{cellule}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return (
    <div className={bloc.type === "pourquoi" ? "seance-pourquoi" : "seance-etape"}>
      <h4>{bloc.titre}</h4>
      <p>{bloc.texte}</p>
    </div>
  );
}

export default function PageProgramme({ params }) {
  const p = trouverProgramme(params.slug);
  if (!p) notFound();
  const autres = p.autres.map(trouverProgramme).filter(Boolean);

  return (
    <>
      {/* BANNIÈRE */}
      <section className="programme-hero" style={fond(`images/${p.image}`)}>
        <Link href="/programmes/" className="retour">Tous les programmes</Link>
        <p className="programme-cat">{p.categorie}</p>
        <h1>{p.titre}</h1>
        <p className="programme-accroche">{p.accroche}</p>
        <dl className="infos">
          {p.infos.map((info) => (
            <div className="info" key={info.label}>
              <dt>{info.label}</dt>
              <dd>{info.valeur}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* POUR QUI + OBJECTIFS */}
      <section className="section">
        <div className="pour-qui">
          <h2 className="titre-section">Pour qui ?</h2>
          <p>{p.pourQui.texte}</p>
          <ul className="objectifs">
            {p.pourQui.objectifs.map((o) => <li key={o}>{o}</li>)}
          </ul>
          <p className="coach-du-programme">
            Ton coach sur ce programme : <strong>{p.pourQui.coach}</strong>
          </p>
        </div>
      </section>

      {/* LA SEMAINE TYPE */}
      <section className="section section-craie">
        <h2 className="titre-section">Ta semaine type</h2>
        <p className="intro">Clique sur un jour d'entraînement pour voir la séance en détail.</p>
        <div className="semaine">
          {p.semaine.map((jour) =>
            jour.repos ? (
              <div className="jour jour-repos" key={jour.jour}>
                <span className="jour-nom">{jour.jour}</span>
                <span className="jour-seance">{jour.seance}</span>
              </div>
            ) : (
              <a href={`#${jour.id}`} className="jour" key={jour.jour}>
                <span className="jour-nom">{jour.jour}</span>
                <span className="jour-seance">{jour.seance}</span>
                <span className="jour-duree">{jour.duree}</span>
              </a>
            )
          )}
        </div>
      </section>

      {/* LE DÉTAIL DES SÉANCES */}
      <section className="section">
        <h2 className="titre-section">Le détail des séances</h2>
        <div className="seances">
          {p.seances.map((s) => (
            <article className="seance" id={s.id} key={s.id}>
              <header className="seance-tete">
                <p className="seance-jour">{s.jour}</p>
                <h3>{s.titre}</h3>
              </header>
              <div className="seance-corps">
                {s.blocs.map((bloc, i) => <BlocSeance bloc={bloc} key={i} />)}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* PROGRESSION */}
      <section className="section section-noire">
        <h2 className="titre-section">Comment tu progresses</h2>
        <ol className="phases">
          {p.phases.map((phase) => (
            <li className="phase" key={phase.titre}>
              <h3>{phase.titre}</h3>
              <p>{phase.texte}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* CONSEILS + QUESTIONS */}
      <section className="section">
        <div className="deux-colonnes">
          <div>
            <h2 className="titre-section">{p.conseilsTitre}</h2>
            <ul className="conseils">
              {p.conseils.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="titre-section">Questions fréquentes</h2>
            {p.faq.map((q) => (
              <details className="question" key={q.question}>
                <summary>{q.question}</summary>
                <p>{q.reponse}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* AUTRES PROGRAMMES */}
      <section className="section section-craie">
        <h2 className="titre-section">D'autres programmes</h2>
        <div className="grille">
          {autres.map((a) => <CarteProgramme key={a.slug} programme={a} />)}
        </div>
      </section>

      <section className="appel">
        <h2>Prêt à commencer ?</h2>
        <p>Ta première semaine est offerte. Sans engagement.</p>
        <Link href="/contact/" className="bouton bouton-clair">Commencer {p.titre}</Link>
      </section>
    </>
  );
}
