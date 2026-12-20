---
title: "版本資訊"
layout: "~/layouts/MarkdownLayout.astro"
showReleaseDates: true
---

[查看下載頁面](/zh-tw/download)

## v8.4.6

- 截圖、釘選圖片和內建圖片編輯器現在共用同一個箭頭面板。從預設樣式開啟 **More arrows** 時，預設為錐形弧線。再次開啟時，會保留自訂的起點、桿身和終點。
- 畫好箭頭後將截圖釘選到桌面，按**空白鍵**就能繼續編輯。修改或刪除箭頭後，圖片上不再留下殘影。
- 修正點選釘選圖片的樣式面板後，復原和重做的快速鍵失效的問題。使用箭頭工具時，復原再重做剛畫的箭頭，就能直接繼續編輯。
- **遠端桌面** 在 Windows、macOS 和 Linux（X11）上截圖或標註時，若偵測到系統指標完全透明，SnipArc 會自動顯示軟體游標。這個游標不會出現在輸出的圖片中。
- **macOS** 可在選取範圍的外觀設定中啟用「Use a software cursor while snipping」。安裝映像檔中的橘色箭頭會引導你將 SnipArc 拖到「應用程式」。
- **Linux** 在 X11 和 Wayland 下都能手動啟用軟體游標。在 Wayland 多螢幕預覽中，按一下「Edit or save…」即可用內建圖片編輯器開啟選取範圍。

[下載 v8.4.6](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.6)

## v8.4.5

- 截圖與釘選圖片支援離線辨識 QR Code 和條碼，可複製結果並查看本次工作階段的掃描記錄。
- 將釘選圖片的雙擊動作設為切換縮圖，即可縮小並再次雙擊還原先前的縮放比例。 [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- 較大的 AI 模型可在設定中單獨下載。基礎離線元件套件包含離線 OCR 與預設 AI 元件。 [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** 修正截圖時游標懸停辨識遺漏與管理員選項錯位。MSIX 版修正開機啟動，並內建離線 AI 元件。
- **macOS** 自訂截圖支援尺寸、位置、延遲和預設。原圖預覽支援 Retina 截圖，也可從複製通知開啟圖片繼續編輯。
- **Linux** 控制視窗提供自訂截圖和掃描記錄。Wayland 支援預設選取範圍和複製後通知。

[Windows](/zh-tw/download#windows-download) · [macOS](/zh-tw/download#macos) · [Linux x86_64](/zh-tw/download#linux) · [GitHub 發行說明](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **文字標註支援 LaTeX 公式。** 可插入行內或獨立公式並即時預覽。公式編輯器支援搜尋範本、LaTeX 自動補全與本機歷史記錄。公式可再次編輯，匯出的截圖也會保留排版效果。
- **工具列自訂更靈活。** 可移動或移除預設群組、調整或隱藏確認與取消按鈕，並從按鈕庫復原。
- **診斷與更新。** 可在設定中傳送診斷報告或將診斷套件儲存到本機，也可開啟後續當機報告的自動傳送。更新提醒會在適當時機顯示。
- **Windows** 修正 WASD 移動游標與標註工具快速鍵的衝突。以 Alt+數字切換工具。修正切換顯示器或縮放比例後放大鏡大小異常的問題。可從系統匣選單開啟快速入門。
- **macOS** 修正首次截圖與編輯釘選圖片時工具列位置偏移的問題。儲存時會先隱藏截圖工具列再開啟對話框，並修正畫面閃黑。改善 LaTeX 公式描邊，修正標註與匯出 PNG 中的英文顯示，以及拼音組字和候選視窗定位。移除首次啟動引導。
- **Linux 體驗版** 移除 Wayland 下釘選圖片編輯工具列多出的底板。快速入門也會說明，釘選的圖片會在獨立視窗中開啟。

[Windows](/zh-tw/download#windows-download) · [macOS](/zh-tw/download#macos) · [Linux x86_64](/zh-tw/download#linux) · [GitHub 發行說明](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

## v8.4.1

- 離線 OCR、AI 去背與 AI 擦除改為首次使用時下載，支援進度、即時速度、續傳及代理伺服器。Windows 安裝程式約 13 MB。
- 首次截圖會引導選擇工具列配置，並在同一視窗顯示 AI 下載進度。
- SnipArc 內建圖片檢視與編輯。在 macOS 開啟通用 DMG，將 SnipArc 拖入「應用程式」。
- 中國大陸優先使用境內鏡像，失敗時切換至 GitHub。修正下載卡住、背景下載完成無通知和代理設定未生效的問題，補齊 44 條翻譯。

## v8.4.0 — SnipArc 首次支援 macOS

- 支援 macOS 15.0 或更新版本。Intel 與 Apple Silicon 共用一個內含 SnipArc 和 ImagePerch 的通用 DMG。
- 支援區域與視窗截圖、標註、釘選到桌面、離線 OCR，可從選單列進入截圖與設定。
- 新增登入時啟動、更新檢查及 DMG 驗證。更新時取代「應用程式」內的應用程式。中斷後可續傳。
- 捲動截圖、螢幕錄製、GIF 錄製及 WindowSift 可在 Windows 使用。macOS 的 AI 去背與 AI 擦除需要執行環境及模型。

## v8.3.0

- 新增應用程式內回饋及評分，支援功能投票、初次體驗和後續聯絡。
- 預設檔名為 SnipArc_YYYY-MM-DD_HH-mm-ss.png。快速儲存、自動儲存與釘選備份使用原子寫入，避免產生不完整的檔案。
- 錄製結果視窗與截圖會避開程式自身視窗。略過截圖後出現的外部視窗並重新偵測。
- 大型表格改用 MSAA，辨識從 195 毫秒以上降至約 5 毫秒。修正滑鼠移動事件遺失導致辨識框位置不更新。

## v8.2.0

- 釘選圖片支援 AI 去背、AI 擦除與離線 OCR，可直接選取及複製文字。
- 改善自訂滑鼠操作、工具列提示、貼紙快捷項目與啟動時快捷鍵重試。新增意見回饋及經去除敏感資訊的診斷資料匯出。

## v7.20.8

歷史版本。網站畫面使用 SnipArc v7.20.9。

示範流程包括框選、標註、複製或儲存。功能和資源依版本而異。

[查看使用說明](/zh-tw/faq)
