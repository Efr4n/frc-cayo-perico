# Politique de sécurité

## Signaler un problème

Si vous trouvez une faille ou une donnée qui ne devrait pas être publique, contactez directement la direction du FRC (Efran ou Smok) en message privé. N'ouvrez pas de ticket public.

## Règles du dépôt

- Ne jamais committer de mot de passe, jeton, clé ou fichier `.env` (bloqués par `.gitignore`).
- Ne jamais publier d'informations personnelles réelles des membres : uniquement les pseudos et personnages RP.
- Ne pas ajouter de script, police ou image hébergés chez un tiers : tout doit rester dans `site/`.
- Ne pas utiliser `innerHTML`, `eval` ou des attributs `on…=` / `style=` : la CI refusera la publication.
- Toute modification passe par le workflow `Vérifier et publier`.

## Recommandations GitHub

- Activer l'authentification à deux facteurs sur tous les comptes ayant accès au dépôt.
- *Settings → Branches* : protéger `main` (pull request obligatoire, contrôles réussis requis).
- *Settings → Code security* : activer Secret scanning et Push protection.
- Limiter l'accès en écriture à la direction.
