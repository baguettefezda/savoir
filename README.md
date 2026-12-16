# Savoir — plateforme de cours en ligne

**Savoir** est une plateforme de cours en ligne développée dans le cadre du module
**Gestion de Projet & Travail Collaboratif** (Prof. M. Aymen Assali).

Le site permet de parcourir un catalogue de cours, d'ouvrir la fiche détaillée d'un
cours, de s'inscrire, de suivre sa progression module par module et de contacter
l'équipe pédagogique.

## Équipe et rôles Scrum

| Membre | Compte GitHub | Rôle Scrum | Responsabilités |
| --- | --- | --- | --- |
| Safa Jelliti | `baguettefezda` | Product Owner | Ordonne le carnet de produit, valide le périmètre, développe |
| Binôme | `theswingingjunk` | Scrum Master | Veille au cadre, lève les obstacles, développe et relit |

Il n'y a pas de chef de projet : les choix techniques et le volume réalisable sont
décidés par l'équipe de développement.

## Périmètre livré (Sprint 1)

- R1 — Catalogue de six cours
- R2 — Recherche par titre
- R3 — Filtre par catégorie
- R4 — Fiche détaillée d'un cours
- R5 — Inscription à un cours
- R6 — Suivi de progression
- R7 — Formulaire de contact validé
- R8 — Tableau de bord « Mes cours »
- R9 — Accessibilité et affichage mobile

Hors périmètre du Sprint 1 : espace formateur (R10), lecture vidéo (R11),
certificat de fin (R12).

## Stack technique

- HTML5, CSS3, JavaScript natif (modules ES)
- Données statiques dans `data/cours.json`, chargées avec `fetch`
- Persistance locale de la progression et des inscriptions via `localStorage`
- Tests de la logique métier en Python 3.10+ (`unittest`)

Aucun serveur applicatif ni base de données : le site est un site statique, ce qui
permet un hébergement GitHub Pages sans coût et sans secret à gérer.

## Lancer le site en local

Le catalogue charge `data/cours.json` avec `fetch()` : les pages doivent être servies
par un serveur HTTP.

```bash
python3 -m http.server 8000
```

Ouvrir ensuite <http://localhost:8000>.

## Lancer les tests

```bash
python3 -m unittest discover -s tests -v
```

## Structure du projet

```text
.
├── index.html            # accueil et cours mis en avant
├── cours.html            # catalogue filtrable
├── fiche.html            # fiche détaillée d'un cours
├── inscription.html      # panier et confirmation d'inscription
├── mes-cours.html        # tableau de bord et progression
├── contact.html          # formulaire de contact
├── css/style.css         # styles communs, responsive
├── js/                   # catalogue, fiche, inscription, progression, contact
├── data/cours.json       # six cours
├── outils.py             # logique métier testable
├── tests/                # tests unitaires Python
└── docs/                 # livrables et sources des documents
```

## Workflow Git

- `main` est protégée : aucune poussée directe, une revue approuvée est requise.
- Chaque membre travaille sur une branche `prenom-sujet`.
- Toute intégration passe par une Pull Request de moins de 400 lignes, remplie avec
  le gabarit `.github/pull_request_template.md`.
- Les commits suivent Conventional Commits : `type(portée): sujet` à l'impératif,
  en minuscules, sans point final, moins de 60 caractères.

## Liens

- Dépôt : <https://github.com/baguettefezda/savoir>
- Suivi : onglet **Issues** (carnet de produit) et **Projects** (tableau Kanban)
