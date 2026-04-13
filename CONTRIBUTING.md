# Contribuer au projet — TP Cloud Services

Merci de contribuer.

## Prérequis

- Node.js (LTS recommandé)
- npm

## Installation

```bash
npm install
```

## Workflow Git (GitFlow)

- Branche stable : `main`
- Branche d’intégration : `develop`
- Branches de feature : `feature/<nom-court>`

### Créer une feature

```bash
git checkout develop
git pull
git checkout -b feature/ma-feature
```

### Travailler et pousser

```bash
git add -A
git commit -m "type: message"
git push -u gitlab feature/ma-feature
```

> Si tu synchronises aussi sur GitHub, tu peux pousser en plus sur `origin`.

### Merge Requests

- Ouvre une MR : `feature/*` → `develop`
- Une fois validé, ouvre une MR : `develop` → `main`
- Attends que le pipeline GitLab soit **Passed** avant de merger

## Convention de commits (simple)

Format recommandé :

- `feat: ...` (nouvelle fonctionnalité)
- `fix: ...` (correction)
- `docs: ...` (documentation)
- `ci: ...` (CI/CD)
- `refactor: ...` (refactor sans changement fonctionnel)

Exemples :

- `feat: add redis caching for popular movies`
- `fix: handle missing env vars in CI`

## Checklist avant Merge Request

Avant d’ouvrir une MR, vérifier localement :

```bash
npm run lint
npm run typecheck
npm run build
```

## Variables d’environnement

- Ne jamais committer de secrets (`.env.local` est ignoré)
- Les variables CI/CD doivent être configurées dans GitLab (Settings → CI/CD → Variables)
