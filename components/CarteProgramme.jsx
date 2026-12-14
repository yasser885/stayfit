import Link from "next/link";
import { fond } from "../lib/asset";

export default function CarteProgramme({ programme }) {
  return (
    <Link href={`/programmes/${programme.slug}/`} className="carte">
      <div className="carte-image" style={fond(`images/${programme.image}`)}></div>
      <div className="carte-contenu">
        <p className="carte-meta">{programme.meta}</p>
        <h3>{programme.titre}</h3>
        <p>{programme.resume}</p>
        <span className="lien">Voir le programme</span>
      </div>
    </Link>
  );
}
