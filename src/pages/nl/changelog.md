---
title: "Release-informatie"
layout: "~/layouts/MarkdownLayout.astro"
showReleaseDates: true
---

[Bekijk de downloads](/nl/download)

## v8.4.6

- **More arrows** biedt nu dezelfde opties voor schermafbeeldingen, vastgemaakte afbeeldingen en de ingebouwde afbeeldingseditor. Open het paneel vanuit een voorinstelling om met een tapse boog te beginnen. Bij het opnieuw openen blijven je keuzes voor begin, schacht en einde behouden.
- Maak de schermafbeelding na het tekenen van een pijl vast op het bureaublad en druk op de **spatiebalk** om verder te bewerken. Bij het wijzigen of verwijderen van de pijl blijven er geen sporen meer achter.
- De sneltoetsen voor **Ongedaan maken** en **Opnieuw** werken ook nadat je in het stijlpaneel van een vastgemaakte afbeelding hebt geklikt. Als het pijlgereedschap actief is, kun je een met Opnieuw herstelde pijl meteen bewerken.
- **Extern bureaublad.** In Windows, macOS en Linux (X11) toont SnipArc automatisch een softwarecursor als de aanwijzer tijdens het maken of annoteren van een schermafbeelding volledig doorzichtig wordt. Deze cursor verschijnt niet op de uiteindelijke afbeelding.
- **macOS** Je kunt **Use a software cursor while snipping** inschakelen bij de weergave-instellingen voor de selectie. Een oranje pijl in het DMG-bestand laat zien hoe je SnipArc naar de map Apps sleept.
- **Linux** In X11 en Wayland kun je de softwarecursor handmatig inschakelen. Kies **Edit or save…** in het Wayland-voorbeeld met meerdere schermen om de selectie in de ingebouwde afbeeldingseditor te openen.

[v8.4.6 downloaden](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6)

## v8.4.5

- Scan offline QR-codes en barcodes in schermafbeeldingen en vastgemaakte afbeeldingen. Kopieer resultaten en bekijk scans uit de huidige sessie.
- Met dubbelklikken kun je een vastgemaakte afbeelding verkleinen tot miniatuur en teruggaan naar het vorige zoomniveau. [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- Grotere AI-modellen zijn afzonderlijk te downloaden via Instellingen. Het basispakket bevat offline OCR en de standaard AI-onderdelen. [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** Gemiste detecties bij het aanwijzen en de positie van de beheerdersoptie zijn gecorrigeerd. De MSIX-versie herstelt automatisch opstarten en bevat offline AI-onderdelen.
- **macOS** Aangepaste opname ondersteunt formaat, positie, vertraging en voorinstellingen. Het origineelvoorbeeld ondersteunt Retina en de kopieermelding kan de editor openen.
- **Linux** Het bedieningsvenster biedt aangepaste opname en scangeschiedenis. Wayland ondersteunt vooraf ingestelde gebieden en een melding na kopiëren.

[Windows](/nl/download#windows-download) · [macOS](/nl/download#macos) · [Linux x86_64](/nl/download#linux) · [Releaseopmerkingen op GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **LaTeX-formules in tekstannotaties.** Voeg formules in een tekstregel of in een apart blok in en bekijk meteen het resultaat. De formule-editor biedt doorzoekbare sjablonen, LaTeX-aanvulling en lokale geschiedenis. Formules blijven bewerkbaar en verschijnen ook in geëxporteerde schermafbeeldingen.
- **Meer vrijheid bij het aanpassen van de werkbalk.** Verplaats of verwijder standaardgroepen en herschik of verberg de knoppen voor bevestigen en annuleren. Je kunt onderdelen herstellen vanuit de knoppenbibliotheek.
- **Diagnostiek en updates.** Via Instellingen kun je een diagnostisch rapport versturen, een diagnosepakket lokaal opslaan of toekomstige crashrapporten automatisch laten versturen. Updateherinneringen verschijnen op een geschikt moment.
- **Windows.** Het conflict tussen cursorverplaatsing met WASD en sneltoetsen voor annotatiegereedschap is verholpen. Wissel van gereedschap met Alt+cijfer. Het vergrootglas behoudt de juiste grootte na een wijziging van beeldscherm of schaal. Snel aan de slag is via het systeemvakmenu te openen.
- **macOS.** De werkbalk staat goed bij de eerste schermafbeelding en bij het bewerken van vastgemaakte afbeeldingen. Bij het opslaan verdwijnt de werkbalk vóór het dialoogvenster en flitst het scherm niet meer zwart. De contouren van LaTeX-formules zijn verbeterd. Ook zijn de Engelse tekst in annotaties en geëxporteerde PNG’s, pinyin-invoer en de positie van het suggestievenster gecorrigeerd. De introductie verschijnt niet meer automatisch bij de eerste start.
- **Linux-preview.** De overbodige achtergrond onder de bewerkingswerkbalk van vastgemaakte afbeeldingen op Wayland is verwijderd. De snelstartgids legt uit dat deze afbeeldingen in een apart venster openen.

[Windows](/nl/download#windows-download) · [macOS](/nl/download#macos) · [Linux x86_64](/nl/download#linux) · [Releaseopmerkingen op GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

## v8.4.1

- Offline OCR, uitsnijden met AI en de AI-gum worden bij het eerste gebruik gedownload, met voortgang, snelheid, hervatten en proxy. Het Windows-installatieprogramma is ongeveer 13 MB.
- Bij de eerste opname kies je een werkbalkindeling en volg je de download in hetzelfde venster.
- De afbeeldingsviewer en -editor zijn ingebouwd. Open op macOS de universele DMG en sleep SnipArc naar Apps.
- Op het Chinese vasteland krijgt een lokale mirror voorrang, met GitHub als alternatief. Vastlopende downloads, meldingen op de achtergrond en proxy-instellingen zijn hersteld. Er zijn 44 vertalingen toegevoegd.

## v8.4.0 — SnipArc voor macOS

- Ondersteunt macOS 15.0 en nieuwer. De universele DMG voor Intel en Apple Silicon bevat SnipArc en ImagePerch.
- Gebieds- en vensteropname, annoteren, vastmaken en offline OCR. Gebruik de menubalk om een opname te starten of instellingen te openen.
- Start bij inloggen, controleer updates, verifieer DMG-downloads en hervat downloads. Vervang de apps in Apps om te updaten.
- Scrollopname, scherm- en GIF-opname en WindowSift zijn beschikbaar voor Windows. Op macOS zijn de runtime en modellen voor uitsnijden met AI en de AI-gum vereist.

## v8.3.0

- Feedback en beoordelingen in de app, stemmen op functies, eerste indrukken en contactregistratie.
- Standaardbestandsnaam: SnipArc_YYYY-MM-DD_HH-mm-ss.png. Snel opslaan, automatisch opslaan en back-ups van vastgemaakte afbeeldingen gebruiken atomaire schrijfbewerkingen.
- Opnamen en resultaatvensters sluiten de eigen vensters uit. Externe vensters die later verschijnen, worden overgeslagen en de detectie wordt herhaald.
- MSAA verkort detectie van grote tabellen van 195 ms of meer naar ongeveer 5 ms. Een vastlopend detectiekader bij verloren muisbewegingen is hersteld.

## v8.2.0

- Vastgemaakte afbeeldingen ondersteunen uitsnijden met AI, AI-gum en offline OCR. Selecteer en kopieer tekst op de afbeelding.
- Aanpasbare muisacties, betere tooltips en stickersneltoetsen, en betere herhaling bij het registreren van sneltoetsen. Feedback en geschoonde diagnostische export toegevoegd.

## v7.20.8

Historische versie. De schermafbeeldingen op de site komen uit SnipArc v7.20.9.

Het voorbeeld toont selecteren, annoteren, kopiëren en opslaan. Functies en bestanden hangen af van de versie.

[Lees de hulp](/nl/faq)
