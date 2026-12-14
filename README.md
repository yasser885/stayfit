# StayFit – coaching sportif en ligne (React / Next.js)

Site de démonstration réalisé par Yasser Tabya. Migration du site HTML/CSS/JS vers **React avec Next.js** (App Router, export statique).

## Lancer le projet
```bash
npm install
npm run dev        # http://localhost:3000
```

## Construire le site statique
```bash
npm run build      # génère le dossier out/
# Pour GitHub Pages (dépôt "stayfit") :
NEXT_PUBLIC_BASE_PATH=/stayfit npm run build
```

## Structure
- `app/` : pages (accueil, programmes, `programmes/[slug]`, contact)
- `components/` : Header, Footer, Compteur, CarteProgramme, ListeProgrammes (filtres), FormulaireContact
- `data/programmes.json` : les 6 programmes (séances, semaine type, FAQ…) – une seule source de données
- `lib/` : accès aux données et chemins d'images

## Ce que React apporte ici
- Composants réutilisables (une carte, un en-tête, un compteur) au lieu de HTML copié 8 fois
- Une seule page dynamique pour les 6 programmes, générée depuis le JSON
- État géré avec `useState` (menu burger, filtres, formulaire), `useEffect` (compteurs animés)

## Prochaines étapes possibles
- Connexion Supabase (authentification, enregistrement des demandes du formulaire)
