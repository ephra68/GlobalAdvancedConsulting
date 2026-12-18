# GLOBAL Advanced Consulting

Site institutionnel de GLOBAL Advanced Consulting, réalisé avec Next.js.
Node.js requis : `^20.19.0`, `^22.12.0` ou `>=24.0.0`.

## Installation locale

```bash
npm ci
cp .env.example .env
```

Renseignez `DATABASE_URL` avec l’URL Neon poolée et `DIRECT_URL` avec l’URL directe Neon. Configurez aussi les identifiants admin et le SMTP. Choisissez un mot de passe admin unique et générez une clé de session aléatoire, par exemple avec `openssl rand -base64 32`. Avant `npm run dev`, générez le client Prisma :

```bash
npm run prisma:generate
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

Les catalogues, réglages et messages sont stockés dans PostgreSQL via Prisma et Neon. Le fichier SQLite local ignoré par Git n’est utilisé que pour importer les anciennes données avec `npm run db:import:sqlite`. Exécutez cet import après la migration du schéma et avant la première requête du site sur Neon; le script refuse d’écraser une base déjà remplie.

## Vérification de production

```bash
npm run build
npm run start
```

Ne publiez jamais le fichier `.env` ni les données locales SQLite. Configurez les variables d’environnement dans l’hébergeur lors du déploiement.

## Déploiement sur Vercel

Le fichier `vercel.json` force le framework Next.js et la commande de build `npm run build` (génération Prisma puis compilation Next.js). Aucun fichier `_config.yml` n’est nécessaire.

Le stockage applicatif utilise maintenant Neon, mais un déploiement effectif reste conditionné à la création et à la configuration de la base Neon et des secrets de production.

Avant le premier déploiement :

1. Créez une base Neon et configurez dans Vercel `DATABASE_URL` (URL poolée) et `DIRECT_URL` (URL directe). Ajoutez aussi `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET` et les variables `MAIL_*` requises. Ne placez aucun secret dans le dépôt.
2. Depuis un environnement muni de `DIRECT_URL`, exécutez `npm run prisma:generate` puis `npm run prisma:migrate:deploy` pour créer les tables.
3. Si vous devez conserver le contenu SQLite existant, renseignez `DATABASE_URL` localement, exécutez `npm run db:import:sqlite` avant toute requête vers la nouvelle base, puis vérifiez les nombres de fiches et messages dans l’admin.
4. Importez le dépôt `ephra68/GlobalAdvancedConsulting` dans Vercel et gardez le répertoire racine du dépôt (`.`).
5. Déployez, puis testez les pages publiques, la connexion admin, les opérations CRUD, la persistance après redéploiement et l’envoi réel du formulaire de contact.

Utilisez `npm run prisma:push` uniquement pour le prototypage; en production, appliquez les migrations versionnées avec `npm run prisma:migrate:deploy`.
