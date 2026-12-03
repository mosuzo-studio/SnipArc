---
title: 'Release information'
layout: '~/layouts/MarkdownLayout.astro'
showReleaseDates: true
---

Check the [download page](/download) for available packages.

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
