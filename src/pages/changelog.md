---
title: 'Release information'
layout: '~/layouts/MarkdownLayout.astro'
showReleaseDates: true
---

Check the [download page](/download) for available packages.

## v8.4.7

- **Save the highlighted area without clicking first.** When the outline matches a window or control, press `Ctrl+Shift+S` on Windows or Linux, or `⇧⌘S` on macOS. Use `Ctrl+S` or `⌘S` for Save As.
- **Resize pinned images** by dragging an edge or corner. Press `Esc` while dragging to restore the previous size and position.
- **Customize the toolbar** with five sizes from 80% to 125% and a choice of Lightweight or Classic icons. Your button layout stays the same.
- **Silent recognition** lets you select text directly on a screenshot without opening the results panel. Enable **Extract text automatically after capture**, then select **Silent recognition** under **Recognition mode**.
- Hide the tray or menu bar icon and keep using the capture shortcut. Assign a shortcut to **Open settings** or launch SnipArc again to open Preferences. New settings and prompts are available in all 15 interface languages.
- **Windows** HDR screenshots retain more highlight detail when shared in sRGB. The first capture detects SnipArc windows more reliably. Offline OCR requires the Offline AI components.
- **macOS** Capturing a pinned image excludes its shadow and preserves odd pixel dimensions on Retina displays. Color is more consistent across previews, pinned images, and exported PNGs. OCR uses Apple Vision.
- **Linux** The Linux preview supports X11 and Wayland and includes offline OCR for English and Simplified Chinese. The Wayland multi-monitor preview saves at the original resolution, and newly authorized shortcuts work without a restart.

[Download v8.4.7](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.7)

## v8.4.6

- **More arrows** now offers the same controls in screenshots, pinned images, and the built-in image editor. Open it from a preset to start with a tapered arc. The panel remembers your custom start, shaft, and end.
- Pin an annotated screenshot and press **Space** to keep editing. Changing or deleting an arrow no longer leaves a trace of the original.
- **Undo and Redo** shortcuts now work after you click the style panel on a pinned image. With the arrow tool active, you can keep editing a newly drawn arrow after undoing and redoing it.
- **Remote desktops.** On Windows, macOS, and Linux (X11), SnipArc shows a software cursor if it detects a fully transparent pointer during capture or annotation. The software cursor never appears in the resulting image.
- **macOS** You can enable **Use a software cursor while snipping** in Selection appearance. An orange arrow in the DMG guides you as you drag SnipArc to Applications.
- **Linux** You can enable the software cursor manually on X11 and Wayland. In the Wayland multi-monitor preview, choose **Edit or save…** to open the selected region in the built-in image editor.

[Download v8.4.6](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6)

## v8.4.5

- Scan QR codes and barcodes offline from screenshots and pinned images. Copy decoded text and revisit scans from the current session.
- Set a pinned image’s double-click action to **Toggle thumbnail** to shrink it and then restore its previous zoom level. [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- Larger offline AI models are available as separate downloads in Settings. The base component package includes Offline OCR and the default AI components. [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** Fixed missed hover detection during capture and the administrator option’s layout in Settings. The MSIX edition fixes startup and bundles offline AI components.
- **macOS** Custom capture supports fixed size, position, delay, and presets. Original-image preview supports Retina captures, and copied captures can be opened for editing from the notification.
- **Linux** The control window offers Custom capture and scan history. Wayland supports preset capture regions and copying with a notification.

[Windows](/download#windows-download) · [macOS](/download#macos) · [Linux x86_64](/download#linux) · [GitHub release](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **LaTeX formulas in text annotations.** Insert inline or display formulas with a live preview. The formula editor includes searchable templates, LaTeX completion, and local history. Formulas stay editable and render in exported screenshots.
- **Toolbar customization.** Move or remove default groups and rearrange or hide the Confirm and Cancel buttons. Use the button library to restore items.
- **Diagnostics and updates.** Send a diagnostic report from Settings or save a diagnostic package locally. You can enable automatic sending for future crash reports. Update reminders appear at a less disruptive moment.
- **Windows** fixes conflicts between WASD cursor movement and annotation tool shortcuts. Use Alt+number to switch tools. The capture magnifier keeps the correct size after display or scaling changes. Open Quick Start from the tray menu when you need it.
- **macOS** fixes toolbar placement on the first capture and when editing pinned images. The capture toolbar hides before the Save dialog opens, and saving no longer flashes black. LaTeX formula outlines render more cleanly. English text in annotations and exported PNGs, Pinyin composition, and candidate window placement are also fixed. The first-launch walkthrough pop-up has been removed.
- **Linux preview** removes the extra background behind the pinned-image editing toolbar on Wayland. Quick Start explains that pinning opens the image in a separate window.

[Windows](/download#windows-download) · [macOS](/download#macos) · [Linux x86_64](/download#linux) · [GitHub release](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

## v8.4.3

- **All platforms** space out in-app feedback prompts. Choose a rating or vote to submit it, and add details if you wish. In mainland China, in-app update downloads try the Tencent Cloud mirror first and fall back to GitHub if it fails.
- **Windows and macOS** improve Offline OCR for pinned images. Select text to copy it or mark it up with a highlighter, underline, wavy underline, or strikethrough. The OCR panel follows the capture selection as you drag it. Settings make it easier to check Offline AI component status and find manual installation options.
- **Windows** can add copied images to Clipboard History (Win+V) when enabled. Fixed a compatibility issue when restarting after an update from an older version.
- **macOS** starts capture in whole-window selection mode. Press Tab to select individual controls when UI element detection is enabled. Fixed a crash when right-clicking to exit capture. The zoom percentage briefly appears when you resize a pinned image.
- **Linux** fixes pinned images appearing smaller than the selected region on Wayland with fractional scaling. Pinned images match the selection size and retain their original pixels. The fix was confirmed on KDE Plasma and GNOME Wayland at 125% scaling. [Issue #2](https://github.com/mosuzo-studio/SnipArc/issues/2)

[Download SnipArc](/download) · [GitHub release](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.3)

## v8.4.2

- **All platforms** gain live previews for arrow styles. Choose a straight, curved, or tapered shaft and set the two ends independently.
- **Windows** fixes saving secondary toolbar layouts and text styles. The input method candidate panel follows the text caret. The magnifier is positioned correctly on secondary displays, and pinned images can be restored from older backups. Failed backups leave the last complete backup intact.
- **macOS** adds detection of buttons and other controls when Accessibility access is granted. Capture fixes cover full-screen, mixed-scale displays, the menu bar, and the Dock. Text annotation and font selection also receive fixes.
- The **macOS** menu opens faster and links to the built-in image viewer and editor. New configurations default to the native appearance, with Fluent 2 available in settings. AI cutout and AI eraser download their components on demand.
- The first **Linux preview** is an x86_64 AppImage. It supports screenshots, annotation, copying, saving, and Pin to Desktop on X11 and Wayland. Desktops without a system tray can use the control window.
- **Linux** adds manual scrolling capture on Wayland. Top-level window selection works on X11 and can be enabled on GNOME Wayland with an optional extension. Ubuntu 26.04 with GNOME Wayland was the main test environment.

[Linux x86_64 download](/download#linux) · [Run the AppImage](/guide#linux-appimage) · [GitHub release](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.2)

## v8.4.1

- OCR, AI cutout, and AI eraser now download on demand the first time you use them, with progress, live speed, resumable transfers, and proxy support. The Windows installer is now about 13 MB.
- Your first capture guides you through choosing a toolbar layout and shows AI download progress in the same window.
- SnipArc now includes the image viewer and editor. On macOS, open the Universal DMG and drag SnipArc to Applications.
- In mainland China, AI components download from a domestic mirror first and fall back to GitHub.
- Fixed AI downloads that stalled mid-transfer, missing notifications for finished background downloads, and proxy settings that were not applied. Added 44 missing translations.

## v8.4.0 — SnipArc for macOS

- The first macOS version supports macOS 15.0 or later. One Universal DMG works on Intel and Apple Silicon Macs and includes SnipArc and ImagePerch.
- Capture a region or a window, add annotations, pin images to the desktop, and extract text with offline OCR. The menu bar provides quick access to capture and settings.
- macOS adds login startup, update checks, and verified DMG downloads. Install an update by replacing the apps in Applications.
- Scrolling capture, screen recording, GIF recording, and WindowSift remain available on Windows. AI cutout and AI eraser on macOS require their runtime and models.
- The updater retains partial downloads so an interrupted transfer can resume.

## v8.3.0

- Added in-app feedback and rating system with feature voting, first-time experience feedback, and contact tracking.
- Default filename now includes `SnipArc_` prefix (format: `SnipArc_YYYY-MM-DD_HH-mm-ss.png`) to identify source when using multiple tools.
- Quick save, auto-save, and pin backup now write atomically, preventing partial files when disk is full.
- Recording result windows and capture sessions now automatically avoid the app's own windows.
- Fixed UI automation timeout for large tables by switching to MSAA hit testing, reducing recognition time from 195ms+ to ~5ms.
- External windows appearing after screenshot are now correctly skipped and re-probed.
- Fixed lost mouse movement events causing recognition frames to stay at old positions.

## v8.2.0

- Pinned images now support AI cutout, AI eraser, and offline OCR with text selection and copying directly on the image.
- Customize mouse actions for pinned images. Toolbar tooltips and sticker shortcuts have been improved.
- Improved startup hotkey retries and added in-app feedback and redacted diagnostics export.

## v7.20.8

Historical entry. The website’s product screenshots now show SnipArc v7.20.9; this entry is not a claim that v7.20.8 is the latest software release.

The illustrated capture workflow covers selecting a region, adding annotations, and copying or saving the result. Available features and bundled resources depend on the software version.

## Need help?

[Choose a download](/download) or [read the usage help](/faq).
