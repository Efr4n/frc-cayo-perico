# Politique de sécurité

## Signaler un problème

Si vous trouvez une faille ou une donnée qui ne devrait pas être publique, contactez directement la direction du FRC (Efran ou Smoke) en message privé. N'ouvrez pas de ticket public.

## Règles du dépôt

- Ne jamais committer de mot de passe, jeton, clé ou fichier `.env` (bloqués par `.gitignore`).
- Ne jamais publier d'informations personnelles réelles des membres : uniquement les pseudos, noms RP et ID en jeu. **Jamais d'ID Discord** : le contrôle automatique le signale.
- Ne pas ajouter de script, police ou image hébergés chez un tiers : tout doit rester dans `site/`.
- Ne pas utiliser `innerHTML`, `eval` ou des attributs `on…=` / `style=` : le contrôle automatique échouera.
- Avant chaque envoi : `python3 outils/construire.py && python3 outils/verifier.py`.
- Cloudflare met en ligne chaque envoi sur `main`, même si le contrôle GitHub échoue : regarder son résultat après l'envoi.

## Recommandations GitHub

- Activer l'authentification à deux facteurs sur tous les comptes ayant accès au dépôt.
- *Settings → Branches* : protéger `main` (pull request obligatoire, contrôles réussis requis).
- *Settings → Code security* : activer Secret scanning et Push protection.
- Limiter l'accès en écriture à la direction.
