# FRC — Fuerza Revolucionaria Cubana · Dossier Cayo Perico

Site de candidature de la **Fuerza Revolucionaria Cubana** pour la reprise de Cayo Perico sur le serveur FiveM **RedSide**.

Site statique, sans dépendance, sans outil de build : il suffit d'héberger le dossier `site/`.

---

## Contenu

| Chapitre | Section |
|---|---|
| — | Ouverture (diaporama), chiffres clés |
| I | Le FRC : manifeste et piliers |
| II | Origines : frise *Una revolución en el exilio* |
| III | Identité : accent, background, code, style, lexique |
| IV | Structure : organigramme interactif des rangs |
| V | Vision long terme : 3 phases + engagements |
| VI | Gobierno de Cayo Perico (vue publique / vue FRC) |
| VII | Guardia de Cayo Perico (vue publique / vue FRC) |
| VIII | Operaciones : la face cachée |
| IX | Scènes RP proposées, filtrables |
| X | Direction : Efran (El Jefe) & Smok (El Segundo) |
| XI | Membres : 20 dossiers |
| XII | Véhicules (à compléter) |
| XIII | Archives : photos du projet 2026, visionneuse plein écran |

## Compléter les membres et les véhicules

Tout se fait dans **un seul fichier** : [`site/assets/js/data.js`](site/assets/js/data.js).

**Un membre :** remplacez un `empty()` par :

```js
{
  name: 'Pseudo',
  rank: 'Capitán',
  role: 'Comandante de la Guardia',
  branch: 'guardia',          // direccion | gobierno | guardia | operaciones
  bio: 'Courte présentation du personnage.',
},
```

Gardez **20 entrées** au total (le nombre d'emplacements se règle avec `memberSlots`).

**Un véhicule :** remplacez un `slot('terrestres')` par :

```js
{ category: 'terrestres', model: 'Nom du modèle', usage: 'Convoi, escorte…' },
```

Catégories disponibles : `terrestres`, `blindes`, `aeriens`, `maritimes`, `motos`.

Les textes sont toujours affichés comme du texte brut : vous pouvez écrire n'importe quel caractère sans risque.

**Date de réponse :** `responseDate` dans `CONFIG` alimente le compte à rebours de fin de page.

## Voir le site en local

Les modules JavaScript exigent un serveur (l'ouverture directe du fichier ne suffit pas) :

```bash
cd site
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Mise en ligne

### Option A — GitHub Pages (inclus)

1. *Settings → Pages → Source :* **GitHub Actions**.
2. Chaque `push` sur `main` lance le workflow `Vérifier et publier` : contrôles de sécurité, puis publication.

> GitHub Pages sur un dépôt **privé** nécessite un abonnement GitHub payant. Sur un dépôt public, le site et ses fichiers sont visibles de tous.

### Option B — Cloudflare Pages ou Netlify (recommandé pour la sécurité maximale)

Dossier à publier : `site`. Aucune commande de build. Le fichier `site/_headers` est appliqué automatiquement et ajoute les en-têtes HTTP que GitHub Pages ne permet pas de définir (voir ci-dessous).

## Sécurité

- **Zéro ressource externe** : polices, images et scripts sont auto-hébergés. Aucun traceur, aucun CDN, aucune requête vers un tiers.
- **Content Security Policy stricte** (`default-src 'none'`), avec **Trusted Types** : seuls les fichiers du site peuvent s'exécuter, aucun script ou style en ligne n'est accepté.
- **Aucune injection HTML possible** : le contenu dynamique (membres, véhicules) est créé avec `textContent` / `createElement`, jamais `innerHTML`.
- **Images nettoyées** : toutes les métadonnées (EXIF, localisation, logiciel…) ont été retirées.
- **Protection anti-copie (dissuasive)** : sélection du texte, copier/couper, clic droit, glisser des images, impression et raccourcis (Ctrl+A/C/S/U/P, F12) sont bloqués. Cela décourage la copie mais ne peut pas l'empêcher totalement (captures d'écran, code source).
- **Non indexé** : `noindex` + `robots.txt` pour que le dossier n'apparaisse pas dans les moteurs de recherche.
- **Aucun referrer** envoyé, aucun formulaire.
- **CI** : le workflow bloque toute publication si un script en ligne, un gestionnaire `on…=`, un attribut `style`, une ressource externe ou une API d'injection apparaît.
- **Actions GitHub épinglées par empreinte** (SHA) et mises à jour par Dependabot ; jetons à privilèges minimaux.
- **En-têtes HTTP** (`site/_headers`, Cloudflare/Netlify) : HSTS, `frame-ancestors 'none'` / `X-Frame-Options` (anti-clickjacking), `nosniff`, `Permissions-Policy` restrictive, isolation cross-origin.

Voir aussi [SECURITY.md](SECURITY.md).

## Arborescence

```
site/
├── index.html
├── _headers            en-têtes HTTP (Cloudflare Pages / Netlify)
├── robots.txt
└── assets/
    ├── css/main.css
    ├── js/data.js      ← membres, véhicules, date de réponse
    ├── js/main.js      interactions
    ├── fonts/          polices (SIL Open Font License)
    └── img/            photos recadrées en WebP
```

## Crédits

Polices sous licence SIL Open Font License 1.1 : Anton, Fraunces, Inter, IBM Plex Mono (licences dans `site/assets/fonts/`).

Projet roleplay fictif. Personnages, lieux et organisations sont des éléments de jeu (GTA V / FiveM). Aucune affiliation avec des personnes ou des groupes réels.
