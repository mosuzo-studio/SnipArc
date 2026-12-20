---
title: "Notes de version"
layout: "~/layouts/MarkdownLayout.astro"
showReleaseDates: true
---

[Voir les téléchargements](/fr/download)

## v8.4.6

- **More arrows** propose les mêmes réglages pour les captures, les images épinglées et l’éditeur d’images intégré. Depuis un préréglage, le panneau s’ouvre sur un arc effilé. Il conserve ensuite votre combinaison de départ, de corps et d’arrivée.
- Épinglez une capture après avoir tracé une flèche, puis appuyez sur **Espace** pour poursuivre la retouche. Modifier ou supprimer la flèche ne laisse plus de trace de l’ancien tracé.
- Les raccourcis **Annuler** et **Rétablir** fonctionnent même après un clic dans le panneau de style d’une image épinglée. Si l’outil Flèche est actif, vous pouvez modifier une flèche dès que vous la rétablissez.
- **Bureau à distance.** Sous Windows, macOS et Linux (X11), SnipArc affiche automatiquement un curseur logiciel si le pointeur devient entièrement transparent pendant la capture ou l’annotation. Ce curseur n’apparaît pas dans l’image finale.
- **macOS** Vous pouvez activer **Use a software cursor while snipping** dans les réglages d’apparence de la sélection. Dans le DMG, une flèche orange vous guide pour glisser SnipArc dans le dossier Applications.
- **Linux** Le curseur logiciel peut être activé manuellement sous X11 et Wayland. Dans l’aperçu de plusieurs écrans sous Wayland, choisissez **Edit or save…** pour ouvrir la sélection dans l’éditeur d’images intégré.

[Télécharger la version 8.4.6](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6)

## v8.4.5

- Scannez hors ligne les codes QR et les codes-barres dans les captures et les images épinglées. Copiez le résultat et retrouvez les scans de la session en cours.
- Le double-clic sur une image épinglée peut la réduire en miniature, puis rétablir le zoom précédent. [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- Les modèles d’IA plus volumineux se téléchargent séparément depuis les réglages. Le paquet de base inclut l’OCR hors ligne et les composants d’IA par défaut. [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** Correction des détections manquées au survol et du placement de l’option administrateur. La version MSIX corrige le démarrage automatique et intègre les composants d’IA hors ligne.
- **macOS** La capture personnalisée accepte les dimensions, la position, le délai et les préréglages. L’aperçu de l’original prend en charge Retina et la notification de copie ouvre l’éditeur.
- **Linux** La fenêtre de contrôle propose la capture personnalisée et l’historique des scans. Wayland prend en charge les zones prédéfinies et la notification de copie.

[Windows](/fr/download#windows-download) · [macOS](/fr/download#macos) · [Linux x86_64](/fr/download#linux) · [Notes de version sur GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **Formules LaTeX dans les annotations de texte.** Insérez une formule en ligne ou sur une ligne distincte et visualisez-la en temps réel. L’éditeur propose la recherche de modèles, la saisie semi-automatique et un historique local. Les formules restent modifiables et figurent dans les captures exportées.
- **Barre d’outils plus personnalisable.** Déplacez ou supprimez les groupes par défaut, réorganisez ou masquez les boutons de confirmation et d’annulation, et restaurez les éléments depuis la bibliothèque de boutons.
- **Diagnostics et mises à jour.** Les réglages permettent d’envoyer un rapport de diagnostic, d’enregistrer un paquet de diagnostic localement ou d’activer l’envoi automatique des futurs rapports de plantage. Les rappels de mise à jour s’affichent au moment opportun.
- **Windows.** Correction du conflit entre le déplacement du curseur avec WASD et les raccourcis des outils d’annotation. Utilisez Alt+chiffre pour changer d’outil. La loupe conserve aussi la bonne taille après un changement d’écran ou d’échelle. Le guide de démarrage rapide est accessible depuis la zone de notification.
- **macOS.** Correction de la position de la barre d’outils lors de la première capture et du décalage de la barre d’édition des images épinglées. Lors de l’enregistrement, la barre disparaît avant l’ouverture de la boîte de dialogue et l’écran ne clignote plus en noir. Amélioration des contours des formules LaTeX et correction du texte anglais dans les annotations et PNG exportés, de la saisie pinyin et de la position de la fenêtre de suggestions. Le guide ne s’ouvre plus automatiquement au premier lancement.
- **Aperçu Linux.** Suppression du fond superflu sous la barre d’édition des images épinglées sous Wayland. Le guide de démarrage rapide précise que ces images s’ouvrent dans une fenêtre distincte.

[Windows](/fr/download#windows-download) · [macOS](/fr/download#macos) · [Linux x86_64](/fr/download#linux) · [Notes de version sur GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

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
