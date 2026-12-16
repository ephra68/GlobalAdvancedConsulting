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

## Administration et publication

1. Connectez-vous sur [http://localhost:3000/admin/login](http://localhost:3000/admin/login) avec `ADMIN_EMAIL` et `ADMIN_PASSWORD` configurés dans `.env`.
2. Dans le tableau de bord, ouvrez **Services**, **Secteurs**, **Projets**, **Formations** ou **Actualités** pour créer, modifier ou supprimer les fiches correspondantes.
3. Pour une nouvelle fiche, indiquez un slug unique composé de minuscules, chiffres et tirets (par exemple `conseil-numerique`), puis renseignez les champs demandés.
4. Choisissez **Brouillon** pour garder l’élément privé ou **Publié** pour le rendre visible. Les fiches publiées apparaissent sur leurs pages publiques ; les projets, secteurs, formations et actualités apparaissent également sur la page d’accueil.
5. Pour publier un avis, ouvrez **Avis clients**, saisissez le témoignage réel, son attribution, confirmez que vous avez l’autorisation du client et choisissez **Publié**. Aucun avis fictif n’est fourni ni publié par défaut. Un avis en brouillon n’est pas affiché.

Les images peuvent être indiquées par une URL `https://` ou par un chemin local du dossier `public` (par exemple `/images/projet.jpg`). Utilisez uniquement des images dont vous avez les droits d’utilisation. Pour une image de secteur sous licence, renseignez aussi son auteur, sa licence et les liens vers sa source et sa licence afin que le crédit soit affiché sur le site.

Le back-office et les messages sont enregistrés dans `src/data/global-ac.sqlite` (SQLite local ; le `DATABASE_URL` du schéma Prisma n’est pas utilisé par ce stockage). Sauvegardez ce fichier avant toute maintenance. L’hébergement Vercel configuré dans ce dépôt ne fournit pas de base SQLite persistante : la connexion admin, les avis et les modifications de catalogue ne doivent pas y être activés avant la migration vers une base de données hébergée et persistante.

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
