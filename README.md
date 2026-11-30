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
