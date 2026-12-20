---
title: "Informacje o wydaniach"
layout: "~/layouts/MarkdownLayout.astro"
showReleaseDates: true
---

[Przejdź do pobierania](/pl/download)

## v8.4.6

- **More arrows** udostępnia te same ustawienia na zrzutach ekranu, przypiętych obrazach i we wbudowanym edytorze obrazów. Po otwarciu panelu z gotowego stylu widoczny jest zwężany łuk. Po ponownym otwarciu panel zachowuje wybrany początek, trzon i koniec strzałki.
- Po narysowaniu strzałki przypnij zrzut do pulpitu i naciśnij **spację**, aby kontynuować edycję. Zmiana lub usunięcie strzałki nie pozostawia już śladów jej poprzedniego kształtu.
- Skróty **Cofnij** i **Ponów** działają również po kliknięciu panelu stylu przypiętego obrazu. Gdy narzędzie strzałki jest aktywne, po użyciu polecenia Ponów można od razu edytować przywróconą strzałkę.
- **Pulpit zdalny.** Jeśli podczas robienia zrzutu lub dodawania adnotacji wskaźnik stanie się całkowicie przezroczysty, SnipArc automatycznie wyświetli kursor programowy w systemach Windows, macOS i Linux (X11). Kursor ten nie jest widoczny na gotowym obrazie.
- **macOS** W ustawieniach wyglądu zaznaczenia można włączyć opcję **Use a software cursor while snipping**. Pomarańczowa strzałka w oknie obrazu DMG pokazuje, gdzie przeciągnąć SnipArc, aby zainstalować go w folderze Aplikacje.
- **Linux** Kursor programowy można włączyć ręcznie w X11 i Waylandzie. W podglądzie wielu monitorów w Waylandzie wybierz **Edit or save…**, aby otworzyć zaznaczony obszar we wbudowanym edytorze obrazów.

[Pobierz wersję 8.4.6](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6)

## v8.4.5

- Skanuj kody QR i kody kreskowe offline ze zrzutów i przypiętych obrazów. Kopiuj wyniki i przeglądaj skany z bieżącej sesji.
- Dwuklik może zmniejszyć przypięty obraz do miniatury, a ponowny dwuklik przywraca poprzednie powiększenie. [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- Większe modele AI można pobrać osobno w ustawieniach. Pakiet podstawowy zawiera OCR offline i domyślne składniki AI. [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** Poprawiono wykrywanie po najechaniu kursorem i położenie opcji administratora. Wersja MSIX poprawia autostart i zawiera składniki AI offline.
- **macOS** Przechwytywanie niestandardowe obsługuje rozmiar, pozycję, opóźnienie i ustawienia wstępne. Podgląd obsługuje Retina, a powiadomienie o skopiowaniu otwiera edytor.
- **Linux** Okno sterowania udostępnia przechwytywanie niestandardowe i historię skanów. Wayland obsługuje zaprogramowane obszary i powiadomienia po skopiowaniu.

[Windows](/pl/download#windows-download) · [macOS](/pl/download#macos) · [Linux x86_64](/pl/download#linux) · [Informacje o wydaniu na GitHubie](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **Formuły LaTeX w adnotacjach tekstowych.** Wstawiaj formuły w tekście lub w osobnym bloku i oglądaj podgląd na żywo. Edytor obsługuje wyszukiwanie szablonów, uzupełnianie LaTeX i lokalną historię. Formuły pozostają edytowalne i są widoczne na wyeksportowanych zrzutach.
- **Więcej opcji dostosowania paska narzędzi.** Można przenosić lub usuwać domyślne grupy, zmieniać położenie lub ukrywać przyciski zatwierdzania i anulowania oraz przywracać elementy z biblioteki przycisków.
- **Diagnostyka i aktualizacje.** W ustawieniach można wysłać raport diagnostyczny, zapisać pakiet diagnostyczny lokalnie lub włączyć automatyczne wysyłanie raportów o przyszłych awariach. Przypomnienia o aktualizacjach pojawiają się w dogodnym momencie.
- **Windows.** Usunięto konflikt między przesuwaniem kursora klawiszami WASD a skrótami narzędzi do adnotacji. Narzędzia można przełączać za pomocą Alt+cyfra. Lupa zachowuje prawidłowy rozmiar po zmianie ekranu lub skali. Szybki start jest dostępny w menu zasobnika.
- **macOS.** Poprawiono położenie paska narzędzi przy pierwszym zrzucie i podczas edycji przypiętych obrazów. Podczas zapisu pasek znika przed otwarciem okna dialogowego, a ekran nie miga na czarno. Poprawiono obrysy formuł LaTeX, wyświetlanie angielskiego tekstu w adnotacjach i eksportowanych plikach PNG, składanie tekstu pinyin i położenie okna podpowiedzi. Usunięto automatyczne okno wprowadzenia przy pierwszym uruchomieniu.
- **Wersja testowa dla Linuksa.** Usunięto nadmiarowe tło pod paskiem edycji przypiętych obrazów w sesji Wayland. Szybki start wyjaśnia, że te obrazy otwierają się w osobnym oknie.

[Windows](/pl/download#windows-download) · [macOS](/pl/download#macos) · [Linux x86_64](/pl/download#linux) · [Informacje o wydaniu na GitHubie](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

## v8.4.1

- OCR offline, wycinanie z AI i gumka AI pobierają się przy pierwszym użyciu. Widać postęp i prędkość, a pobieranie obsługuje wznawianie i proxy. Instalator Windows zajmuje około 13 MB.
- Pierwszy zrzut pomaga wybrać układ paska i wyświetla postęp pobierania w tym samym oknie.
- Przeglądarka i edytor obrazów są wbudowane. W macOS otwórz uniwersalny DMG i przeciągnij SnipArc do Aplikacji.
- W Chinach kontynentalnych pierwszeństwo ma lokalny serwer lustrzany, a przy błędzie używany jest GitHub. Naprawiono zatrzymane pobieranie, powiadomienia w tle i ustawienia proxy. Dodano 44 tłumaczenia.

## v8.4.0 — SnipArc na macOS

- Obsługuje macOS 15.0 lub nowszy. Jeden DMG dla Intel i Apple Silicon zawiera SnipArc oraz ImagePerch.
- Zrzuty obszarów i okien, adnotacje, przypinanie i OCR offline. Pasek menu daje dostęp do przechwytywania i ustawień.
- Start przy logowaniu, sprawdzanie aktualizacji i weryfikacja DMG oraz wznawianie pobierania. Aby zaktualizować, zastąp programy w Aplikacjach.
- Zrzuty z przewijaniem, nagrywanie ekranu i GIF oraz WindowSift są dostępne w Windows. Wycinanie i gumka AI w macOS wymagają środowiska wykonawczego i modeli.

## v8.3.0

- Opinie i oceny w aplikacji, głosowanie na funkcje, pierwsze wrażenia i rejestrowanie kontaktów.
- Domyślna nazwa: SnipArc_YYYY-MM-DD_HH-mm-ss.png. Szybkie i automatyczne zapisy oraz kopie przypiętych obrazów są zapisywane atomowo.
- Okna wyników i przechwytywanie pomijają okna SnipArc. Zewnętrzne okna pojawiające się po zrzucie są pomijane, a wykrywanie wznawiane.
- MSAA skraca wykrywanie dużych tabel z ponad 195 ms do około 5 ms. Naprawiono ramkę pozostającą w starej pozycji po utracie zdarzeń myszy.

## v8.2.0

- Przypięte obrazy obsługują wycinanie z AI, gumkę AI i OCR offline z zaznaczaniem i kopiowaniem tekstu.
- Konfigurowalne akcje myszy, ulepszone podpowiedzi paska, skróty naklejek i ponawianie rejestracji skrótów. Dodano opinie i eksport danych diagnostycznych po usunięciu poufnych informacji.

## v7.20.8

Wydanie historyczne. Zrzuty w witrynie pochodzą ze SnipArc v7.20.9.

Przykład obejmuje zaznaczanie, adnotacje, kopiowanie i zapis. Funkcje i zasoby zależą od wersji.

[Przeczytaj pomoc](/pl/faq)
