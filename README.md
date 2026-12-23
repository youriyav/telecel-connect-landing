# telecel-connect-landing

Page vitrine publique de l'application mobile **Telecel Connect** (Telecel Centrafrique), développée par EC-INNOV. Angular 20 + Tailwind CSS v4, page unique statique.

## Commandes

```bash
npm install
npm start          # développement, http://localhost:4300
npm run preview    # build de production, http://localhost:4301
npm run build      # dist/telecel-connect-landing/browser
npm run lint       # prettier --check + tsc
npm test           # Karma (CHROME_BIN vers msedge.exe + --browsers=ChromeHeadless si pas de Chrome)
npm run e2e        # Playwright (serveur sur 4331)
```

## Ports

| Usage | Port |
| --- | --- |
| Développement (`npm start`) | 4300 |
| Prévisualisation production (`npm run preview`) | 4301 |
| e2e Playwright | 4331 |
| Docker (hôte) | 8081 |

(Le dashboard `frontend/` utilise 4200 / 4321 / 8080.)

## Docker

```bash
docker build -t telecel-landing .
docker run --rm -p 8081:80 telecel-landing
```

Ou, depuis la racine du workspace : `docker compose up -d --build landing` (service `landing`, port `LANDING_HOST_PORT`, 8081 par défaut).

## Configuration et placeholders

Tout se règle dans `src/app/landing.config.ts` (valeur vide ou `#` = absent, sans cassure visuelle) :

- liens **App Store** et **Google Play** (boutons désactivés tant qu'ils sont vides) ;
- liens **Facebook, YouTube, Instagram, LinkedIn** (masqués si vides) ;
- URL des **3 vidéos** tutoriels (« Bientôt disponible » si vide) ;
- **e-mail de contact** (non affiché pour l'instant).

Autres placeholders : logo provisoire (carré rouge + « t », cf. `docs/logo.png`) ; domaine de production dans `public/robots.txt` et `public/sitemap.xml` (`CONNECT.EXAMPLE`) ; pas d'image Open Graph (carte Twitter `summary`).
