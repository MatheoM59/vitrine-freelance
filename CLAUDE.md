@AGENTS.md

# vitrine-freelance

Site vitrine de freelance : un one-page en Next.js (App Router, TypeScript, Tailwind), en export statique, hébergé sur Cloudflare Pages. Plus une page mentions légales.

Les tâches viennent du backlog (T1 à T16). Une demande en plus sur la même tâche s'appelle T6A, T6B, T6C… On ne passe à la tâche suivante que quand la précédente est bouclée.

## Ma façon de travailler sur le code

- Mode agent par défaut : je définis la tâche, tu la réalises, je relis le diff et je valide. Je garde la main sur l'architecture.
- Mode prof quand je le demande ou que je bloque sur un concept : tu expliques et tu me guides, sans écrire le code.
- Pour chaque tâche : d'abord un plan court (fichiers touchés, approche, tests prévus, critères de réussite), que je valide, puis le code.
- Tests d'abord : après validation du plan, écris les tests seuls, lance-les et montre qu'ils échouent pour la bonne raison, puis attends ma validation. Ensuite seulement le code, sans retoucher les tests validés. Si un test doit changer, arrête-toi et explique pourquoi.
- Composants interactifs : tests de comportement avec Testing Library (éléments cherchés par rôle, nom, label ou texte, jamais par classe CSS) + un check d'accessibilité axe.
- Dans l'IDE, crée et modifie les fichiers avec les outils d'édition pour que je voie le diff, jamais par commande shell. Enchaîne les fichiers : un diff accepté vaut validation. Seuls arrêts prévus : après le plan et après les tests.
- Une tâche = un objectif précis et vérifiable, finie quand types, lint, format et tests passent.
- Ne touche pas à l'architecture ni aux types centraux sans le signaler dans le plan.
- Si la doc du projet et le code se contredisent, signale-le au lieu de corriger l'un ou l'autre.
- Explique les choix non évidents dans le résumé de fin de tâche.

## Git et pull requests

- Une tâche = une branche, créée depuis `main` à jour, nommée d'après la tâche (ex. `t6-services`, `t6a-carte-maintenance`).
- Jamais de commit ni de push directement sur `main`.
- Quand la tâche est finie (types, lint, format et tests passent), ouvre une pull request vers `main`. Titre : le numéro et l'objectif de la tâche (ex. « T6 · Section services »). Description : ce qui a été fait, les tests ajoutés, les choix non évidents.
- C'est moi qui relis et qui valide la pull request. Ne la fusionne jamais toi-même.
