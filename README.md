# TimeTravel Agency - Webapp Interactive

Projet pédagogique : création d’une webapp interactive pour une agence fictive de voyage temporel de luxe.

## Groupe
- BANCE Ousmane
- SELLIER Louis

## Description
TimeTravel Agency est une landing page immersive en thème sombre premium. Elle présente trois destinations temporelles, un agent conversationnel, un quiz de recommandation personnalisé et un formulaire de pré-réservation.

## Stack technique
- HTML5
- CSS3 responsive mobile-first
- JavaScript Vanilla
- Animations CSS + Intersection Observer
- Chatbot simulé côté front-end
- Déploiement possible : Vercel, Netlify, GitHub Pages ou Cloudflare Pages

## Features implémentées
- Page d’accueil complète
- Hero section avec animation de portail temporel
- Présentation de l’agence
- Galerie de 3 destinations temporelles
- Cards interactives avec hover effects
- Informations détaillées par destination
- Chatbot intégré en bas à droite
- Réponses automatisées sur les destinations, prix, sécurité et conseils
- Quiz personnalisé de recommandation
- Formulaire de réservation avec validation automatisée
- Design responsive mobile et desktop
- Lazy loading des images
- Documentation open source

## Destinations
1. Paris 1889 — Belle Époque, Exposition Universelle, Tour Eiffel
2. Crétacé -65M — dinosaures, nature préhistorique, aventure
3. Florence 1504 — Renaissance, art, architecture, Michel-Ange

## IA utilisées / transparence
- Code généré et amélioré avec assistance IA
- Chatbot : logique conversationnelle simulée en JavaScript, sans appel API externe
- Images : liens Unsplash utilisés comme placeholders libres pour le rendu web
- Maquette : structure inspirée du prompt de landing page premium dark mode

## Installation locale
Aucune dépendance n’est nécessaire.

```bash
# Ouvrir directement index.html dans un navigateur
# ou lancer un serveur local simple
python -m http.server 8000
```

Puis ouvrir :

```text
http://localhost:8000
```

## Déploiement
### Option Netlify
1. Aller sur Netlify
2. Glisser-déposer le dossier du projet
3. Récupérer l’URL publique

### Option Vercel
1. Créer un repository GitHub
2. Importer le repo dans Vercel
3. Déployer automatiquement

### Option GitHub Pages
1. Pousser les fichiers sur GitHub
2. Aller dans Settings > Pages
3. Choisir la branche main et le dossier racine
4. Publier le site

## Tests réalisés
- Navigation Header → Hero → Destinations → Quiz → Réservation
- Ouverture / fermeture du chatbot
- Questions types testées :
  - Quels sont les prix ?
  - Quelle destination choisir ?
  - Parle-moi de Paris 1889
  - Est-ce dangereux ?
  - Je veux voir des dinosaures
  - Je suis passionné d’art
- Test responsive mobile et desktop
- Test formulaire de pré-réservation

## Améliorations possibles
- Remplacer le chatbot simulé par une API Mistral, Groq ou OpenRouter
- Ajouter les vrais visuels du premier projet TimeTravel Agency
- Ajouter une vidéo de fond hébergée sur Cloudinary ou Supabase Storage
- Ajouter un backend pour sauvegarder les réservations
- Ajouter une authentification client

## Licence
Projet pédagogique - TimeTravel Agency - Webapp Interactive.
