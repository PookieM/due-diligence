# Due Diligence — Analyse éthique & financière

Application web pour analyser des actifs financiers selon des critères éthiques et financiers, propulsée par Claude (Anthropic).

## Déploiement sur Vercel (5 minutes)

### 1. Mettre le code sur GitHub

```bash
# Dans le dossier du projet
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TON_USERNAME/due-diligence.git
git push -u origin main
```

### 2. Connecter Vercel

1. Va sur [vercel.com](https://vercel.com) → "Add New Project"
2. Importe ton repo GitHub `due-diligence`
3. Vercel détecte automatiquement Vite — clique "Deploy" sans rien changer

### 3. Ajouter la clé API (critique — garde-la secrète)

1. Dans ton projet Vercel → Settings → Environment Variables
2. Ajoute : `ANTHROPIC_API_KEY` = ta clé API Anthropic
3. Scope : Production + Preview
4. Clique "Save" → "Redeploy"

### 4. Partager

Ton URL Vercel (ex: `due-diligence-xyz.vercel.app`) est prête.
Ta compagne peut l'ouvrir sur Chrome Android → menu → "Ajouter à l'écran d'accueil".

## Mises à jour

```bash
# Modifie le code, puis :
git add .
git commit -m "Description du changement"
git push
# Vercel redéploie automatiquement en 30 secondes
```

## Clé API Anthropic

Obtenir une clé : [console.anthropic.com](https://console.anthropic.com)
La clé reste dans Vercel côté serveur — jamais exposée dans le navigateur.
