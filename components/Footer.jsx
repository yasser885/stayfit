import Link from "next/link";

export default function Footer() {
  return (
    <footer className="footer">
      <Link href="/" className="logo">STAYFIT</Link>
      <nav>
        <Link href="/">Accueil</Link>
        <Link href="/programmes/">Programmes</Link>
        <Link href="/contact/">Contact</Link>
      </nav>
      <p>
        © {new Date().getFullYear()} StayFit, projet de démonstration réalisé par Yasser Tabya.
      </p>
    </footer>
  );
}
