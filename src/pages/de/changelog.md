---
title: "Versionshinweise"
layout: "~/layouts/MarkdownLayout.astro"
showReleaseDates: true
---

[Downloads ansehen](/de/download)

## v8.4.6

- **More arrows** bietet für Screenshots, angeheftete Bilder und den integrierten Bildeditor dieselben Einstellungen. Beim Wechsel von einer Vorlage ist ein keilförmiger Bogen voreingestellt. Die eigene Kombination aus Anfang, Schaft und Ende bleibt beim erneuten Öffnen erhalten.
- Nach dem Anheften eines Screenshots lässt sich der eingezeichnete Pfeil mit der **Leertaste** weiterbearbeiten. Beim Ändern oder Löschen bleiben keine Reste des alten Pfeils zurück.
- Die Tastenkürzel für **Rückgängig** und **Wiederholen** funktionieren auch nach einem Klick in die Stilpalette eines angehefteten Bildes. Ist das Pfeilwerkzeug aktiv, lässt sich ein mit „Wiederholen“ wiederhergestellter Pfeil sofort bearbeiten.
- **Remotedesktop.** Wenn der Mauszeiger beim Aufnehmen oder Kommentieren vollständig transparent wird, blendet SnipArc unter Windows, macOS und Linux (X11) automatisch einen Softwarezeiger ein. Er erscheint nicht im fertigen Bild.
- **macOS** In den Einstellungen für das Aussehen der Auswahl lässt sich **Use a software cursor while snipping** aktivieren. Ein orangefarbener Pfeil im DMG zeigt, wie Sie SnipArc zur Installation in den Ordner „Programme“ ziehen.
- **Linux** Unter X11 und Wayland lässt sich der Softwarezeiger manuell aktivieren. In der Mehrbildschirmvorschau unter Wayland öffnet **Edit or save…** den ausgewählten Bereich im integrierten Bildeditor.

[v8.4.6 herunterladen](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6)

## v8.4.5

- QR-Codes und Barcodes lassen sich offline aus Screenshots und angehefteten Bildern lesen. Ergebnisse können kopiert und in der Sitzungsverlaufsliste erneut geöffnet werden.
- Ein Doppelklick kann ein angeheftetes Bild als Miniatur anzeigen und anschließend zur vorherigen Vergrößerung zurückkehren. [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- Größere KI-Modelle lassen sich in den Einstellungen separat herunterladen. Das Basispaket enthält Offline-OCR und die standardmäßigen KI-Komponenten. [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** Verbessert die Erkennung beim Überfahren mit der Maus und die Position der Administratoroption. Die MSIX-Version korrigiert den Autostart und enthält Offline-KI-Komponenten.
- **macOS** Die benutzerdefinierte Aufnahme unterstützt Größe, Position, Verzögerung und Vorlagen. Die Originalvorschau unterstützt Retina-Aufnahmen. Die Kopierbenachrichtigung öffnet den Editor.
- **Linux** Das Kontrollfenster bietet benutzerdefinierte Aufnahme und Scanverlauf. Wayland unterstützt voreingestellte Aufnahmebereiche und Benachrichtigungen beim Kopieren.

[Windows](/de/download#windows-download) · [macOS](/de/download#macos) · [Linux x86_64](/de/download#linux) · [Versionshinweise auf GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **LaTeX-Formeln in Textanmerkungen.** Formeln lassen sich im Text oder als eigener Block einfügen und in Echtzeit anzeigen. Der Formeleditor bietet durchsuchbare Vorlagen, LaTeX-Vervollständigung und einen lokalen Verlauf. Formeln bleiben bearbeitbar und erscheinen auch in exportierten Screenshots.
- **Flexiblere Symbolleiste.** Standardgruppen lassen sich verschieben oder entfernen. Die Schaltflächen zum Bestätigen und Abbrechen können verschoben, ausgeblendet und aus der Schaltflächenbibliothek wiederhergestellt werden.
- **Diagnose und Updates.** In den Einstellungen können Sie einen Diagnosebericht senden, ein Diagnosepaket lokal speichern oder künftige Absturzberichte automatisch senden lassen. Update-Hinweise erscheinen zu einem passenden Zeitpunkt.
- **Windows.** Konflikte zwischen der Cursorsteuerung per WASD und den Tastenkürzeln der Anmerkungswerkzeuge wurden behoben. Werkzeuge wechseln Sie mit Alt+Ziffer. Die Lupe behält nach einem Bildschirm- oder Skalierungswechsel die richtige Größe. Der Schnellstart ist über das Infobereichsmenü erreichbar.
- **macOS.** Die Aufnahmeleiste sitzt beim ersten Screenshot korrekt, und die Bearbeitungsleiste angehefteter Bilder ist nicht mehr versetzt. Beim Speichern blendet SnipArc die Aufnahmeleiste vor dem Speicherdialog aus und verhindert schwarzes Aufblitzen. LaTeX-Formeln mit Kontur werden sauberer dargestellt. Englischer Text in Anmerkungen und PNG-Exporten, die Pinyin-Eingabe und die Position des Vorschlagsfensters wurden korrigiert. Das Einführungsfenster beim ersten Start entfällt.
- **Linux-Vorschau.** Der überstehende Hintergrund unter der Bearbeitungsleiste angehefteter Bilder wurde unter Wayland entfernt. Der Schnellstart erklärt, dass angeheftete Bilder in einem eigenen Fenster geöffnet werden.

[Windows](/de/download#windows-download) · [macOS](/de/download#macos) · [Linux x86_64](/de/download#linux) · [Versionshinweise auf GitHub](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

## v8.4.1

- Offline-OCR, KI-Freistellung und KI-Radierer werden beim ersten Einsatz mit Fortschritt, Geschwindigkeit, Fortsetzung und Proxy-Unterstützung heruntergeladen. Der Windows-Installer ist etwa 13 MB groß.
- Bei der ersten Aufnahme wählst du das Symbolleistenlayout und siehst den Downloadfortschritt der KI-Komponenten im selben Fenster.
- Bildbetrachter und Editor sind integriert. Öffne in macOS das universelle DMG und ziehe SnipArc in „Programme“.
- Auf dem chinesischen Festland wird ein lokaler Spiegel bevorzugt, mit GitHub als Ausweichquelle. Downloadstillstand, fehlende Hintergrundmeldungen und Proxy-Einstellungen wurden korrigiert. 44 Übersetzungen wurden ergänzt.

## v8.4.0 — SnipArc für macOS

- Geeignet für macOS 15.0 und neuer. Ein universelles DMG für Intel und Apple Silicon enthält SnipArc und ImagePerch.
- Bereichs- und Fensteraufnahme, Anmerkungen, Anheften und Offline-OCR. Aufnahme und Einstellungen sind über die Menüleiste erreichbar.
- Start bei Anmeldung, Updateprüfung, DMG-Verifizierung und Fortsetzung der Downloads. Ersetze zum Aktualisieren die Apps in „Programme“.
- Scrollaufnahme, Bildschirm- und GIF-Aufnahme sowie WindowSift sind für Windows verfügbar. Unter macOS benötigen KI-Freistellung und KI-Radierer Laufzeitumgebung und Modelle.

## v8.3.0

- App-Feedback und Bewertungen mit Funktionsabstimmungen, Ersteindruck und Kontaktverfolgung wurden hinzugefügt.
- Standardname: SnipArc_YYYY-MM-DD_HH-mm-ss.png. Schnellspeichern, automatisches Speichern und Sicherungen angehefteter Bilder schreiben atomar.
- Aufnahme und Ergebnisfenster schließen eigene Fenster aus. Externe Fenster, die nach der Aufnahme auftauchen, werden übersprungen und neu erkannt.
- MSAA verkürzt die Erkennung großer Tabellen von über 195 ms auf etwa 5 ms. Verlorene Mausereignisse lassen den Erkennungsrahmen nicht mehr an alter Stelle stehen.

## v8.2.0

- Angeheftete Bilder unterstützen KI-Freistellung, KI-Radierer und Offline-OCR mit direkter Textauswahl und Kopieren.
- Mausaktionen lassen sich einstellen. Verbesserte Symbolleistenhinweise, Sticker-Kürzel und Wiederholungsversuche beim Registrieren der Tastenkürzel. App-Feedback und Export bereinigter Diagnosedaten wurden ergänzt.

## v7.20.8

Historischer Eintrag. Die Screenshots auf der Website stammen aus SnipArc v7.20.9.

Im Beispiel wird ein Bereich ausgewählt, markiert und kopiert oder gespeichert. Funktionen und Ressourcen hängen von der Version ab.

[Nutzungshilfe lesen](/de/faq)
