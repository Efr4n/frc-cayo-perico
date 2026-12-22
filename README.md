# FRC — Fuerza Revolucionaria Cubana · Dossier Cayo Perico

Site de candidature de la **Fuerza Revolucionaria Cubana** pour la reprise de Cayo Perico sur le serveur FiveM **RedSide**.

En ligne : https://frc-cayo-perico.efr4n.workers.dev · Site statique, sans dépendance ni code serveur.

---

## Modifier le site

| Quoi | Où |
|---|---|
| Membres, véhicules, date de réponse | `site/assets/js/data.js` |
| Textes et structure | `outils/index.src.html` (jamais `site/index.html`, qui est généré) |
| Apparence | `site/assets/css/main.css` |

Puis, avant d'envoyer :

```bash
python3 outils/construire.py   # génère site/index.html
python3 outils/verifier.py     # sécurité, liens, données
```

**Un membre** se décrit sur une ligne de `data.js` :

```js
{ name: 'pseudo', gameId: '12345', rank: 'Soldado', rp: 'Prénom Nom', branch: '', bio: 'Une phrase de présentation.' },
```

Laissez `''` pour ce qui manque : le site affiche « à venir ». Le total, l'organigramme et l'effectif se recalculent tout seuls.

## Voir le site en local

Les modules JavaScript exigent un serveur (l'ouverture directe du fichier ne suffit pas) :

```bash
cd site
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Mise en ligne

Chaque envoi sur `main` est publié par Cloudflare Workers (réglages dans `wrangler.jsonc`, en-têtes dans `site/_headers`). GitHub ne fait que contrôler.

## Sécurité

- **Zéro ressource externe** : polices, images et scripts sont auto-hébergés. Aucun traceur, aucun CDN, aucune requête vers un tiers.
- **Content Security Policy stricte** (`default-src 'none'`), avec **Trusted Types** et aucune politique autorisée (`trusted-types 'none'`) : seuls les fichiers du site peuvent s'exécuter, aucun script ou style en ligne n'est accepté.
- **Aucune injection HTML possible** : le contenu dynamique (membres, véhicules) est créé avec `textContent` / `createElement`, jamais `innerHTML`.
- **Images nettoyées** : toutes les métadonnées (EXIF, localisation, logiciel…) ont été retirées.
- **Protection anti-copie (dissuasive)** : sélection du texte, copier/couper, clic droit, glisser des images, impression et raccourcis (Ctrl+A/C/S/U/P, F12) sont bloqués. Cela décourage la copie mais ne peut pas l'empêcher totalement (captures d'écran, code source).
- **Non indexé** : `noindex` + `robots.txt` pour que le dossier n'apparaisse pas dans les moteurs de recherche.
- **Aucun referrer** envoyé, aucun formulaire.
- **Contrôle automatique** (`outils/verifier.py`) à chaque envoi : scripts ou styles en ligne, ressources externes, API d'injection, secrets, ID Discord, métadonnées de photos, liens morts, CSP affaiblie, données incomplètes.
- **Actions GitHub épinglées par empreinte** (SHA) et mises à jour par Dependabot ; jetons à privilèges minimaux.
- **En-têtes HTTP** (`site/_headers`, Cloudflare/Netlify) : HSTS, `frame-ancestors 'none'` / `X-Frame-Options` (anti-clickjacking), `nosniff`, `Permissions-Policy` restrictive, isolation cross-origin.

Voir aussi [SECURITY.md](SECURITY.md).

## Arborescence

```
site/       ce qui est public (index.html, 404.html, _headers, assets/)
outils/     source de la page, construction, vérification
sources/    images de travail du Canva, non publiées
```

## Crédits

Polices sous licence SIL Open Font License 1.1 : Anton, Fraunces, Inter, IBM Plex Mono (licences dans `site/assets/fonts/`).

Projet roleplay fictif. Personnages, lieux et organisations sont des éléments de jeu (GTA V / FiveM). Aucune affiliation avec des personnes ou des groupes réels.
