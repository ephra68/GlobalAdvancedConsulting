# GLOBAL Advanced Consulting

Site institutionnel de GLOBAL Advanced Consulting, réalisé avec Next.js.

## Installation locale

```bash
npm ci
cp .env.example .env
```

Renseignez dans `.env` les identifiants admin et les paramètres e-mail. Choisissez un mot de passe admin unique et générez une clé de session aléatoire, par exemple avec `openssl rand -base64 32`.

Lancez le serveur de développement :

```bash
npm run dev
```

Puis ouvrez [http://localhost:3000](http://localhost:3000).

## Vérification de production

```bash
npm run build
npm run start
```

Ne publiez jamais le fichier `.env` ni les données locales SQLite. Configurez les variables d’environnement dans l’hébergeur lors du déploiement.

## Déploiement sur Vercel

Le fichier `vercel.json` force le framework Next.js et la commande de build `npm run build`. Aucun fichier `_config.yml` n’est nécessaire.

1. Poussez la branche `main` sur GitHub.
2. Dans Vercel, choisissez **Add New → Project**, puis importez `ephra68/GlobalAdvancedConsulting`.
3. Gardez le répertoire racine par défaut et lancez le déploiement. Vercel utilise `npm run build`.

La vitrine publique ne nécessite pas de variables d’environnement pour s’afficher. L’administration et l’enregistrement du formulaire de contact utilisent actuellement une base SQLite locale; ils ne sont pas prêts à fonctionner sur Vercel sans migration vers une base de données hébergée. N’activez pas ces fonctions en production avant cette migration et la configuration des variables admin et e-mail.
