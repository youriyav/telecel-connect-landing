# Spec — landing Telecel Connect

Copie de la commande initiale (résumée sans perte de contenu normatif). Référence visuelle : `Landing Telecel Connect.png`.

## Règles absolues
- `frontend/`, `backend/`, `mobil/` en lecture seule ; tout va dans `landing/` (et le `.code-workspace`). Pas de commit ni de push.
- Aucun secret. Aucune statistique ou donnée inventée : ce qui manque devient un placeholder visible, listé dans le rapport.
- Aucune marque, image ni texte d'Orange (inspiration de structure d'une page type « Max it » seulement).
- Ne jamais demander de code PIN Telecel Money ; n'en parler que dans la phrase de sécurité fournie.

## Stack et qualité
Angular standalone, signals, OnPush, composants petits et typés, même style que `frontend/` (Tailwind v4). Build statique léger (pas de librairie d'animation ni de carrousel ; SVG/CSS). Inter hébergée localement, `font-display: swap`. Aucun traceur.

## Design
Rouge `#E32541` (hover `#C81E37`, foncé `#A3162C`, teinte `#FDECEF`), noir chaud `#1A0A0D`, surface sombre `#2A1519`, fond clair `#F6F3F4`, bordure `#E8E1E3`, texte secondaire `#5E5054`, texte clair sur sombre `#E3D3D8`, info `#1F5FBF` sur `#E8F0FC`. Inter 400–800, rayons 12/16/20, grille 4 px, contenu centré 1200 px max, marges 32 px (16 px mobile).
Accessibilité WCAG AA : contrastes 4,5:1, cibles ≥ 44 px, focus visible, balises sémantiques, un seul h1, alt/aria-label, `prefers-reduced-motion`. Mobile d'abord.

## Contenu (français)
1. **En-tête** : logo provisoire (carré rouge + « t ») + « Telecel Connect » ; liens Fonctionnalités, Tutoriels ; bouton rouge « Télécharger ».
2. **Hero** (fond `#1A0A0D`) : h1 « Telecel Connect, » (rouge) puis « plus fluide, plus rapide, plus simple » ; sous-titre « Telecel Money, forfaits, internet et vos services essentiels, réunis au même endroit. Biani, biani. » ; maquette de téléphone décorative (numéro masqué +236 75 ••• •• 09, carte sombre « •••••• F » avec QR décoratif, quatre tuiles), coupée par le bandeau.
3. **Bandeau rouge** : « Simplifiez votre quotidien en téléchargeant l'application Telecel Connect » + boutons « Télécharger dans l'App Store » et « Disponible sur Google Play » (liens depuis la config).
4. **Cartes** (fond `#F6F3F4`, rayon 20, pastille d'icône rouge) : Navigation plus fluide (3 tuiles décalées) ; Telecel Money simplifié (Transférer, Payer, Recevoir, Historique + mini-téléphone) ; Boutique de forfaits (KODE RO WANDE, KETE NGUERE ; barres Internet, Appels, SMS) ; Vos services plus proches (Électricité ENERCA, Eau SODECA, Canal+ · StarTimes, Frais scolaires, Paiement en boutique, Assurance).
5. **Sécurité d'abord** (bloc sombre) : « Votre code secret Telecel Money n'est jamais saisi dans l'application ni enregistré. Chaque appareil est lié à votre compte et chaque opération est protégée. » + Biométrie, Mode hors ligne, Fidélité Gold.
6. **Tutoriels** : 3 cartes vidéo (Télécharger Telecel Connect, Acheter un forfait, Transférer de l'argent) ; sans URL : « Bientôt disponible » et lecture désactivée.
7. **Pied de page** sombre : boutons stores, « Retrouvez-nous sur » Facebook, YouTube, Instagram, LinkedIn (config), « © 2026 Telecel Centrafrique. Application développée par EC-INNOV · www.ec-innov.com ».

## Configuration
`src/app/landing.config.ts` : liens App Store / Google Play, réseaux, URL des 3 vidéos, e-mail de contact. Valeurs vides par défaut ; un lien vide désactive ou masque proprement son bouton.

## SEO et sécurité web
`lang="fr"`, title, description, Open Graph, Twitter card, favicon, `robots.txt`, `sitemap.xml`. nginx : CSP stricte compatible police locale, X-Content-Type-Options, Referrer-Policy, X-Frame-Options, gzip, cache long sur fichiers hachés.

## Docker
nginx sur port distinct (8081) ; service ajouté au compose racine existant.

## Tests
Unitaires : config (liens vides), composant vidéo. Playwright : sections visibles, un seul h1, boutons de store, liens vides, rendu 390 et 1440 px, pas d'erreur console, axe. Lint, tests, build de production et e2e passent avant livraison.
