import ListeProgrammes from "../../components/ListeProgrammes";
import { tousLesProgrammes } from "../../lib/programmes";

export const metadata = { title: "Programmes | StayFit" };

export default function PageProgrammes() {
  const programmes = tousLesProgrammes();
  return (
    <>
      <section className="page-titre">
        <h1>Les programmes</h1>
        <p>Six plans complets, détaillés jour par jour. Filtre par type d'entraînement.</p>
      </section>

      <section className="section">
        <ListeProgrammes programmes={programmes} />
      </section>
    </>
  );
}
