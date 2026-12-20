---
title: "Note di rilascio"
layout: "~/layouts/MarkdownLayout.astro"
showReleaseDates: true
---

[Vai ai download](/it/download)

## v8.4.6

- **More arrows** offre gli stessi controlli nelle catture, nelle immagini fissate e nell’editor di immagini integrato. Se apri il pannello da uno stile predefinito, parti da un arco affusolato. Quando lo riapri, ritrovi le tue impostazioni per inizio, asta e fine.
- Dopo aver disegnato una freccia, fissa la cattura al desktop e premi la **barra spaziatrice** per continuare a modificarla. Se modifichi o elimini la freccia, non restano più tracce del disegno precedente.
- Le scorciatoie **Annulla** e **Ripeti** funzionano anche dopo un clic sul pannello dello stile di un’immagine fissata. Con lo strumento freccia attivo, puoi modificare subito la freccia ripristinata con Ripeti.
- **Desktop remoto.** Su Windows, macOS e Linux (X11), se il puntatore diventa completamente trasparente durante la cattura o l’annotazione, SnipArc mostra automaticamente un cursore software. Il cursore non compare nell’immagine finale.
- **macOS** Puoi attivare **Use a software cursor while snipping** nelle impostazioni dell’aspetto della selezione. Nel DMG una freccia arancione indica come trascinare SnipArc nella cartella Applicazioni.
- **Linux** Puoi attivare manualmente il cursore software su X11 e Wayland. Nell’anteprima di più monitor su Wayland, scegli **Edit or save…** per aprire la selezione nell’editor di immagini integrato.

[Scarica la versione 8.4.6](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6)

## v8.4.5

- Leggi offline codici QR e codici a barre da schermate e immagini fissate. Copia i risultati e consulta le scansioni della sessione corrente.
- Un doppio clic può ridurre un’immagine fissata a miniatura e un secondo doppio clic ripristina lo zoom precedente. [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- I modelli IA più grandi si scaricano separatamente dalle impostazioni. Il pacchetto base contiene OCR offline e i componenti IA predefiniti. [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** Corretti i mancati rilevamenti al passaggio del mouse e la posizione dell’opzione amministratore. L’edizione MSIX corregge l’avvio automatico e include i componenti IA offline.
- **macOS** La cattura personalizzata supporta dimensioni, posizione, ritardo e preimpostazioni. L’anteprima dell’originale supporta Retina e la notifica di copia apre l’editor.
- **Linux** La finestra di controllo offre cattura personalizzata e cronologia delle scansioni. Wayland supporta aree preimpostate e notifiche di copia.

[Windows](/it/download#windows-download) · [macOS](/it/download#macos) · [Linux x86_64](/it/download#linux) · [Note di rilascio su GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **Formule LaTeX nelle annotazioni di testo.** Inserisci formule in linea o su una riga separata con un’anteprima in tempo reale. L’editor offre modelli ricercabili, completamento LaTeX e cronologia locale. Le formule restano modificabili e compaiono nelle schermate esportate.
- **Barra degli strumenti più personalizzabile.** Puoi spostare o rimuovere i gruppi predefiniti, riordinare o nascondere i pulsanti di conferma e annullamento, e ripristinare gli elementi dalla libreria dei pulsanti.
- **Diagnostica e aggiornamenti.** Dalle impostazioni puoi inviare un rapporto di diagnostica, salvare un pacchetto di diagnostica in locale o attivare l’invio automatico dei futuri rapporti sugli arresti anomali. I promemoria di aggiornamento compaiono al momento opportuno.
- **Windows.** Risolto il conflitto tra lo spostamento del cursore con WASD e le scorciatoie degli strumenti di annotazione. Usa Alt+numero per cambiare strumento. La lente di ingrandimento mantiene le dimensioni corrette dopo un cambio di schermo o di ridimensionamento. La guida rapida è nel menu dell’area di notifica.
- **macOS.** Corretti il posizionamento della barra degli strumenti alla prima cattura e lo spostamento della barra di modifica delle immagini fissate. Durante il salvataggio, la barra della cattura scompare prima della finestra di dialogo e lo schermo non lampeggia più in nero. Migliorati i contorni delle formule LaTeX e corretti il testo inglese nelle annotazioni e nei PNG esportati, l’immissione pinyin e la posizione della finestra dei suggerimenti. Rimossa la guida automatica al primo avvio.
- **Anteprima Linux.** Rimosso lo sfondo in eccesso sotto la barra di modifica delle immagini fissate su Wayland. La guida rapida spiega che queste immagini si aprono in una finestra separata.

[Windows](/it/download#windows-download) · [macOS](/it/download#macos) · [Linux x86_64](/it/download#linux) · [Note di rilascio su GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

## v8.4.1

- OCR offline, scontorno con IA e gomma IA scaricati al primo utilizzo con avanzamento, velocità, ripresa e proxy. L’installer di Windows pesa circa 13 MB.
- La prima cattura guida la scelta del layout della barra e mostra l’avanzamento del download IA nella stessa finestra.
- Visualizzatore ed editor integrati. Su macOS apri il DMG universale e trascina SnipArc in Applicazioni.
- In Cina continentale viene usato un mirror locale con GitHub come alternativa. Corretti blocchi, avvisi di download in background e impostazioni proxy. Aggiunte 44 traduzioni.

## v8.4.0 — SnipArc per macOS

- Supporta macOS 15.0 o successivo. Un DMG universale per Intel e Apple Silicon include SnipArc e ImagePerch.
- Cattura di area e finestra, annotazioni, fissaggio e OCR offline. Dalla barra dei menu accedi alle catture e alle impostazioni.
- Avvio all’accesso, controllo degli aggiornamenti, verifica del DMG e ripresa dei download. Per aggiornare, sostituisci le app nella cartella Applicazioni.
- Su Windows restano disponibili cattura a scorrimento, registrazione dello schermo, registrazione GIF e WindowSift. Su macOS, scontorno con IA e gomma IA richiedono runtime e modelli.

## v8.3.0

- Aggiunti feedback e valutazioni in-app, votazioni sulle funzioni, feedback sul primo utilizzo e monitoraggio dei contatti.
- Nome predefinito SnipArc_YYYY-MM-DD_HH-mm-ss.png. Salvataggio rapido, automatico e backup delle immagini fissate usano scritture atomiche.
- La cattura e le finestre dei risultati escludono le finestre dell’app. Le finestre esterne apparse dopo la cattura vengono saltate e il riconoscimento riparte.
- MSAA riduce il rilevamento di tabelle grandi da oltre 195 ms a circa 5 ms. Risolto il problema della cornice ferma quando si perdevano eventi del mouse.

## v8.2.0

- Le immagini fissate supportano scontorno con IA, gomma IA e OCR offline, con selezione e copia del testo direttamente sull’immagine.
- Azioni del mouse personalizzabili. Migliorati suggerimenti della barra, scorciatoie degli adesivi e tentativi di registrazione delle scorciatoie all’avvio. Aggiunti feedback e diagnostica esportabile con dati sensibili oscurati.

## v7.20.8

Voce storica. Le schermate del sito provengono da SnipArc v7.20.9.

L’esempio mostra selezione, annotazione, copia e salvataggio. Funzioni e risorse dipendono dalla versione.

[Leggi la guida](/it/faq)
