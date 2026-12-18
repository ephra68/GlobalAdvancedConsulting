# Décisions de conception

- Les données de départ proviennent de `src/data/site.ts` et sont initialisées une seule fois dans PostgreSQL; les contenus administrés sont ensuite persistés dans Neon.
- Les photos des secteurs informatique et communication, management de projets, santé et transport sont issues de Wikimedia Commons. Le nom de l’image, son auteur, sa source et sa licence sont affichés près de chaque photo.
- Les routes `services`, `secteurs`, `projets`, `formations` et `actualites` lisent les contenus publiés depuis le stockage PostgreSQL; les modifications passent par le back-office.
- La base SQLite locale historique est conservée uniquement comme source facultative pour l’import initial vers Neon.
