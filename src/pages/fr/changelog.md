---
title: "Notes de version"
layout: "~/layouts/MarkdownLayout.astro"
showReleaseDates: true
---

[Voir les téléchargements](/fr/download)

## v8.4.1

- Au premier usage, l’OCR hors ligne, le détourage par IA et la gomme IA se téléchargent à la demande, avec progression, débit, reprise et proxy. L’installeur Windows fait environ 13 Mo.
- La première capture guide le choix de la barre d’outils et affiche la progression du téléchargement IA.
- La visionneuse et l’éditeur d’images sont intégrés. Sur macOS, ouvrez le DMG universel et déplacez SnipArc dans Applications.
- En Chine continentale, un miroir local est prioritaire, avec repli sur GitHub. Correction des blocages, des notifications de téléchargement en arrière-plan et du proxy. Ajout de 44 traductions.

## v8.4.0 — SnipArc sur macOS

- Compatible avec macOS 15.0 ou ultérieur. Un DMG universel pour Intel et Apple Silicon comprend SnipArc et ImagePerch.
- Capture d’une zone ou d’une fenêtre, annotation, épinglage et OCR hors ligne. La barre des menus ouvre la capture et les réglages.
- Ouverture à la connexion, vérification des mises à jour, vérification du DMG et reprise du téléchargement. Pour mettre à jour, remplacez les apps dans Applications.
- Capture défilante, enregistrement d’écran et de GIF, et WindowSift restent disponibles sur Windows. Sur macOS, le détourage par IA et la gomme IA nécessitent l’environnement d’exécution et les modèles.

## v8.3.0

- Ajout des commentaires et notes intégrés, des votes, des avis au premier usage et du suivi des contacts.
- Nom de fichier par défaut : SnipArc_YYYY-MM-DD_HH-mm-ss.png. Enregistrement rapide, automatique et sauvegarde des images épinglées utilisent des écritures atomiques.
- Les fenêtres de résultat et la capture excluent les fenêtres de SnipArc. Les fenêtres externes apparues après la capture sont ignorées et la détection reprend.
- Le repérage MSAA ramène le traitement des grands tableaux de 195 ms ou plus à environ 5 ms. Correction des cadres bloqués à cause d’événements souris perdus.

## v8.2.0

- Les images épinglées prennent en charge le détourage par IA, la gomme IA et l’OCR hors ligne avec sélection et copie du texte au sein de l’image.
- Actions souris personnalisables. Amélioration des infobulles, des raccourcis d’autocollants et de l’enregistrement des raccourcis au démarrage. Commentaires intégrés et export des diagnostics expurgés.

## v7.20.8

Version historique. Les captures du site proviennent de SnipArc v7.20.9.

L’exemple montre la sélection, l’annotation, la copie et l’enregistrement. Les fonctions et ressources dépendent de la version.

[Consulter l’aide](/fr/faq)
