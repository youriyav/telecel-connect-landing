# CLAUDE.md

Ce dépôt est la **page vitrine publique** de l'application mobile Telecel Connect (Telecel Centrafrique), développée par EC-INNOV. Page unique, statique, sans API ni authentification. La spec complète est dans `docs/landing-spec.md` ; la référence visuelle principale est `docs/Landing Telecel Connect.png` (logo provisoire : `docs/logo.png`).

Réponds en **français** pour la documentation, les commits et les textes d'interface ; code, variables et classes en **anglais**.

## Règles absolues

- `../frontend/`, `../backend/` et `../mobil/` sont en lecture seule.
- Aucun secret dans le dépôt. **Aucune statistique ni donnée inventée** : ce qui manque est un placeholder visible, listé dans le README.
- Aucune marque, image ni texte d'Orange (inspiration de structure seulement).
- Ne jamais demander de code PIN Telecel Money ; il n'est mentionné que dans la phrase de sécurité fournie (« Votre code secret Telecel Money n'est jamais saisi… »).
- Aucun traceur ni analytics. Aucune ressource externe (CDN, polices Google) : CSP stricte `'self'`.
- Pas de `style="…"` statique dans les templates (CSP `style-src 'self'`) : classes Tailwind ou liaisons `[style.x]`.

## Commandes

```bash
npm install
npm start                      # ng serve, http://localhost:4300
npm run preview                # build de production servi sur http://localhost:4301
npm run build                  # production → dist/telecel-connect-landing/browser
npm run lint                   # prettier --check + tsc --noEmit (app et specs) ; pas d'ESLint
npm run format                 # prettier --write
npm test                       # Karma + Jasmine ; sans Chrome : CHROME_BIN vers msedge.exe, --browsers=ChromeHeadless
npm run e2e                    # Playwright (lance ng serve sur 4331), captures dans test-results/
docker build -t telecel-landing . && docker run --rm -p 8081:80 telecel-landing
```

## Stack

Angular 20 (standalone, signals, `ChangeDetectionStrategy.OnPush`), **Tailwind CSS v4** via PostCSS, Inter auto-hébergée (`@fontsource/inter`, latin 400–800, `font-display: swap`), build statique classique (pas de SSR). Pas de librairie d'animation ni de carrousel ; icônes SVG inline (`src/app/icon.ts`). Prettier : `printWidth` 100, apostrophes simples.

## Structure

- `src/app/landing.config.ts` : **toute** la configuration éditable (liens App Store / Google Play, réseaux sociaux, URL des 3 vidéos, e-mail de contact), `hasLink()` (vide ou `#` = absent). Valeurs par défaut vides. Rien de ceci dans les composants.
- `src/app/` : un composant par section (`site-header`, `hero`, `phone-mockup`, `store-banner`, `store-buttons`, `feature-cards`, `security-block`, `tutorials`, `video-card`, `site-footer`) assemblés dans `app.ts`.
- Lien de store vide : bouton affiché mais désactivé. Réseau social vide : masqué. Vidéo sans URL : « Bientôt disponible », lecture désactivée.
- `src/styles/tokens.css` (couleurs de la spec) → bloc `@theme` de `src/styles.css`. Aucune couleur en dur dans les composants.
- `e2e/` : Playwright (sections, h1 unique, stores, liens vides, 390/768/1440 px, console, axe WCAG AA).
- `docker/nginx/default.conf` : gzip, cache long sur fichiers hachés, CSP et en-têtes de sécurité.

## Accessibilité

WCAG AA : contrastes 4,5:1, cibles ≥ 44 px, focus visible, balises sémantiques, un seul `h1`, `prefers-reduced-motion` respecté. Les visuels décoratifs sont `aria-hidden`.
