"use client";

import { useEffect, useRef, useState } from "react";

// Chiffre qui monte de 0 à "cible" quand il apparaît à l'écran.
export default function Compteur({ cible, duree = 1500 }) {
  const [valeur, setValeur] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    let frame;

    const observateur = new IntersectionObserver(
      (entrees) => {
        if (!entrees[0].isIntersecting) return;
        observateur.disconnect();
        const debut = performance.now();
        const etape = (maintenant) => {
          const progression = Math.min((maintenant - debut) / duree, 1);
          setValeur(Math.floor(progression * cible));
          if (progression < 1) frame = requestAnimationFrame(etape);
          else setValeur(cible);
        };
        frame = requestAnimationFrame(etape);
      },
      { threshold: 0.5 }
    );

    observateur.observe(element);
    return () => {
      observateur.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [cible, duree]);

  return <span className="compteur" ref={ref}>{valeur}</span>;
}
