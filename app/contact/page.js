import FormulaireContact from "../../components/FormulaireContact";

export const metadata = { title: "Contact | StayFit" };

export default function PageContact() {
  return (
    <>
      <section className="page-titre">
        <h1>Rejoins StayFit</h1>
        <p>Remplis le formulaire, un coach te répond sous 24 heures.</p>
      </section>

      <section className="section">
        <FormulaireContact />
      </section>
    </>
  );
}
