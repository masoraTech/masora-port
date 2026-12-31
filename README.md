# Portfolio Masora Technologies

Site de Masora Technologies réalisé avec Next.js, Prisma et PostgreSQL : présentation des expertises, section « Nos clients », formulaire de contact et espace `/admin` protégé par mot de passe pour gérer les clients et consulter les messages.

## Lancer en local

1. Utiliser une base PostgreSQL nommée `portfolio` ou le projet Neon lié dans `.neon`.
2. Copier `.env.example` vers `.env` et renseigner `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` (au moins 12 caractères) et un `JWT_SECRET` aléatoire (32 caractères minimum). La session admin est un JWT signé avec cette clé ; elle expire 20 minutes après la connexion (`SESSION_MAX_AGE` dans `lib/session.ts`). Pour Neon, `DATABASE_URL` est l’URL poolée de l’application et `DATABASE_URL_UNPOOLED` l’URL directe des migrations Prisma.
3. Installer les dépendances avec `npm install`.
4. Appliquer les migrations et créer les catégories par défaut :

   ```sh
   npx prisma migrate deploy
   npm run db:seed
   ```

5. Démarrer l’application avec `npm run dev`, puis ouvrir `http://localhost:3000`. L’administration est accessible sur `http://localhost:3000/admin`.

Les fichiers générés en développement sont isolés dans `.next-dev`, séparément du build de production dans `.next`. Après une mise à jour de `next.config.mjs`, redémarrer le serveur de développement.

Le seed crée cinq catégories, deux clients de départ (seulement si la table est vide) et le compte admin configuré dans `.env`, mais aucun message de contact. Le mot de passe est stocké sous forme hachée.

Les images téléversées sont stockées dans Netlify Blobs (store `uploads`). En local, lancer le site avec `netlify dev` pour bénéficier de l’émulation de Blobs. La base contient les catégories, les clients et les messages de contact.

Les tables `Project` et `ProjectImage` existent toujours dans la base, mais le site ne les utilise plus.

## Mise en ligne

Chaque envoi sur `main` publie le site sur Netlify. Avant la compilation, les migrations sont appliquées et le compte `ADMIN_EMAIL` reçoit le mot de passe `ADMIN_PASSWORD` des variables d'environnement Netlify. Pour changer ce mot de passe, modifier la variable puis relancer une publication.
