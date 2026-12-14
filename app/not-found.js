import Link from "next/link";

export default function NonTrouve() {
  return (
    <section className="page-titre">
      <h1>Page introuvable</h1>
      <p>Cette page n'existe pas. <Link href="/">Retour à l'accueil</Link></p>
    </section>
  );
}
