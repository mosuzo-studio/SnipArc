---
title: "Versionsinformation"
layout: "~/layouts/MarkdownLayout.astro"
showReleaseDates: true
---

[Visa nedladdningar](/sv/download)

## v8.4.6

- **More arrows** ger nu samma inställningar för skärmbilder, fästa bilder och den inbyggda bildredigeraren. Öppnar du panelen från ett förval börjar du med en avsmalnande båge. Dina val för start, skaft och slut finns kvar när du öppnar panelen igen.
- Rita en pil, fäst skärmbilden på skrivbordet och tryck på **mellanslag** för att fortsätta redigera. När du ändrar eller tar bort pilen lämnar den inte längre några spår.
- Kortkommandona för **Ångra** och **Gör om** fungerar även efter att du har klickat i stilpanelen för en fäst bild. Med pilverktyget aktivt kan du redigera en pil direkt efter att du har återställt den med Gör om.
- **Fjärrskrivbord.** I Windows, macOS och Linux (X11) visar SnipArc automatiskt en programvarumarkör om muspekaren blir helt genomskinlig när du tar en skärmbild eller lägger till anteckningar. Markören syns inte i den färdiga bilden.
- **macOS** Du kan aktivera **Use a software cursor while snipping** i inställningarna för markeringens utseende. En orange pil i DMG-fönstret visar hur du drar SnipArc till mappen Program.
- **Linux** Du kan aktivera programvarumarkören manuellt i X11 och Wayland. Välj **Edit or save…** i förhandsvisningen av flera skärmar i Wayland för att öppna det markerade området i den inbyggda bildredigeraren.

[Hämta version 8.4.6](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6)

## v8.4.5

- Skanna QR-koder och streckkoder offline från skärmbilder och fästa bilder. Kopiera resultat och se skanningar från den aktuella sessionen.
- Dubbelklick kan växla en fäst bild till miniatyr. Dubbelklicka igen för att återgå till föregående zoomnivå. [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- Större AI-modeller kan hämtas separat i inställningarna. Baspaketet innehåller offline-OCR och de förvalda AI-komponenterna. [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** Åtgärdade missar vid hovring och placeringen av administratörsinställningen. MSIX-versionen rättar autostart och innehåller offlinekomponenter för AI.
- **macOS** Anpassad skärmbild stöder storlek, position, fördröjning och förinställningar. Originalvyn stöder Retina och kopieringsaviseringen kan öppna redigeraren.
- **Linux** Kontrollfönstret erbjuder anpassad skärmbild och skanningshistorik. Wayland stöder förinställda områden och aviseringar vid kopiering.

[Windows](/sv/download#windows-download) · [macOS](/sv/download#macos) · [Linux x86_64](/sv/download#linux) · [Versionsinformation på GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **LaTeX-formler i textanteckningar.** Infoga formler i löptext eller som separata block och förhandsgranska dem direkt. Formeleditorn har sökbara mallar, LaTeX-komplettering och lokal historik. Formler går att redigera i efterhand och visas i exporterade skärmbilder.
- **Mer anpassningsbart verktygsfält.** Flytta eller ta bort standardgrupper och flytta eller dölj knapparna för att bekräfta och avbryta. Återställ objekt från knappbiblioteket.
- **Diagnostik och uppdateringar.** I inställningarna kan du skicka en diagnostikrapport, spara ett diagnostikpaket lokalt eller aktivera automatisk sändning av framtida kraschrapporter. Uppdateringspåminnelser visas när det passar bättre.
- **Windows.** Åtgärdade konflikten mellan markörförflyttning med WASD och kortkommandon för anteckningsverktyg. Växla verktyg med Alt+siffra. Förstoringsglaset behåller rätt storlek när bildskärm eller skalning ändras. Snabbstart finns i menyn i meddelandefältet.
- **macOS.** Korrigerade verktygsfältets position vid den första skärmbilden och vid redigering av fästa bilder. Vid sparning döljs verktygsfältet innan dialogrutan öppnas och skärmen blinkar inte längre till i svart. Förbättrade konturerna på LaTeX-formler och korrigerade engelsk text i anteckningar och exporterade PNG-filer, pinyin-inmatningen och förslagsfönstrets placering. Introduktionsrutan visas inte längre vid första start.
- **Förhandsversion för Linux.** Tog bort den överflödiga bakgrunden under verktygsfältet för redigering av fästa bilder på Wayland. Snabbstart förklarar att fästa bilder öppnas i ett separat fönster.

[Windows](/sv/download#windows-download) · [macOS](/sv/download#macos) · [Linux x86_64](/sv/download#linux) · [Versionsinformation på GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

## v8.4.1

- Offline-OCR, friläggning med AI och suddgummi med AI hämtas första gången de används, med förlopp, hastighet, återupptagning och proxy. Windows-installationsprogrammet är ungefär 13 MB.
- Första skärmbilden vägleder dig till en verktygsfältslayout och visar hämtningsförloppet i samma fönster.
- Bildvisaren och redigeraren är inbyggda. På macOS öppnar du universell DMG och drar SnipArc till Program.
- På det kinesiska fastlandet prioriteras en lokal spegel, med GitHub som reserv. Stoppade hämtningar, bakgrundsaviseringar och proxyinställningar har åtgärdats. 44 översättningar tillkom.

## v8.4.0 — SnipArc för macOS

- Stöder macOS 15.0 eller senare. En universell DMG för Intel och Apple Silicon innehåller SnipArc och ImagePerch.
- Områdes- och fönsterbilder, annotering, fästning och offline-OCR. Öppna skärmbilder och inställningar från menyraden.
- Start vid inloggning, uppdateringskontroll, DMG-verifiering och möjlighet att återuppta hämtningar. Byt ut apparna i Program för att uppdatera.
- Rullande skärmbilder, skärm- och GIF-inspelning samt WindowSift finns på Windows. AI-friläggning och AI-suddgummi på macOS kräver körtid och modeller.

## v8.3.0

- Feedback och betyg i appen, omröstning om funktioner, första intryck och kontaktuppföljning.
- Standardnamn: SnipArc_YYYY-MM-DD_HH-mm-ss.png. Snabbsparning, autosparning och säkerhetskopiering av fästa bilder skrivs atomärt.
- Skärmbilder och resultatfönster utesluter SnipArcs egna fönster. Externa fönster som visas efter bilden hoppas över och identifieringen körs på nytt.
- MSAA kortar igenkänningen av stora tabeller från över 195 ms till cirka 5 ms. Ramen fastnar inte längre på den gamla platsen när mushändelser tappas.

## v8.2.0

- Fästa bilder stöder friläggning med AI, suddgummi med AI och offline-OCR med markering och kopiering av text direkt på bilden.
- Anpassningsbara musåtgärder och förbättrade verktygstips, genvägar till klistermärken och registrering av kortkommandon vid start. Feedback och export av rensade diagnostikdata har lagts till.

## v7.20.8

Historisk version. Webbplatsens skärmbilder togs med SnipArc v7.20.9.

Exemplet visar markering, annotering, kopiering och sparning. Funktioner och resurser beror på versionen.

[Läs hjälpen](/sv/faq)
