---
title: '更新说明'
layout: '~/layouts/MarkdownLayout.astro'
showReleaseDates: true
---

可用安装包请参见[下载页面](/zh-cn/download)。

## v8.4.5

- 截图和贴图支持离线二维码识别，可识别二维码和条形码、复制结果并查看本次会话的扫码历史。
- 将贴图的双击动作设为「切换缩略图」，双击一次缩小，再双击恢复之前的缩放比例。 [#3](https://github.com/mosuzo-studio/SnipArc/issues/3)
- 设置中可独立下载较大的 AI 模型。基础离线组件包包含离线 OCR 和默认 AI 组件。 [#4](https://github.com/mosuzo-studio/SnipArc/issues/4)
- **Windows** 修复截图悬停识别漏点和设置中管理员选项错位。MSIX 版修复开机启动，并内置离线 AI 组件。
- **macOS** 自定义截图支持尺寸、位置、延时和预设。原图预览适配 Retina 截图，可从复制通知打开图片继续编辑。
- **Linux** 控制窗口提供自定义截图和扫码历史。Wayland 支持预设截图选区和复制后通知。

[Windows](/zh-cn/download#windows-download) · [macOS](/zh-cn/download#macos) · [Linux x86_64](/zh-cn/download#linux) · [GitHub 发布说明](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.5)

## v8.4.4

- **文字标注支持 LaTeX 公式。** 可插入行内或独立公式并实时预览。公式编辑器支持搜索模板、LaTeX 补全和本地历史记录。公式可以再次编辑，导出的截图也会保留排版效果。
- **工具栏定制更灵活。** 可移动或移除默认分组，调整或隐藏确认和取消按钮，也可从按钮库恢复。
- **诊断与更新。** 可在设置中发送诊断报告或将诊断包保存到本地，也可开启后续崩溃报告的自动发送。应用会在合适的时候显示更新提醒。
- **Windows** 修复 WASD 移动光标与标注工具快捷键的冲突，使用 Alt+数字切换工具。切换显示器或缩放比例后，截图放大镜会保持正确尺寸。需要时可从托盘菜单打开快速上手。
- **macOS** 修复首次截图和编辑贴图时的工具栏偏移。保存时先隐藏截图工具栏，再打开保存对话框，并修复画面闪黑。改善 LaTeX 公式描边，修复标注与导出 PNG 中的英文显示、拼音组合文字和候选窗定位。取消首次启动的引导弹窗。
- **Linux 体验版** 移除 Wayland 下贴图编辑工具栏多余的底板。快速上手也会说明，贴图将在独立窗口中打开。

[Windows](/zh-cn/download#windows-download) · [macOS](/zh-cn/download#macos) · [Linux x86_64](/zh-cn/download#linux) · [GitHub 发布说明](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.4)

## v8.4.3

- **各平台**的应用内反馈邀请会间隔出现。点选评分或投票即可提交，也可以按需补充说明。中国大陆应用内下载更新包优先尝试腾讯云镜像，下载失败时自动回退到 GitHub。
- **Windows 和 macOS** 改进了贴图的离线 OCR。选中文字后可复制、用荧光笔标记、添加下划线、波浪线或删除线。拖动截图选区时，OCR 面板会随选区移动。设置中更容易查看离线 AI 组件状态和找到手动安装入口。
- **Windows** 启用剪贴板历史记录后，复制的图片可在 Win+V 中查看。修复了从旧版更新后重启的兼容性问题。
- **macOS** 截图默认选取整个窗口。启用界面元素识别后，可按 Tab 切换到具体控件。修复了右键退出截图时的崩溃。缩放贴图时会短暂显示缩放比例。
- **Linux** 修复了 Wayland 分数缩放下贴图小于截图选区的问题。贴图现在与选区显示大小一致，并保留原图像素。修复已在 KDE Plasma 和 GNOME Wayland 的 125% 缩放下验证。[Issue #2](https://github.com/mosuzo-studio/SnipArc/issues/2)

[下载 SnipArc](/zh-cn/download) · [GitHub 发布说明](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.3)

## v8.4.2

- **各平台**新增箭头样式的实时预览，可选直线、弧线或渐细线身，两端样式可分别设置。
- **Windows** 修复二级工具栏布局和文字样式保存，输入法候选窗会跟随文字光标。修复副屏放大镜定位和旧版备份中的贴图恢复，备份失败时保留上一份完整备份。
- **macOS** 授予辅助功能权限后，可识别按钮等界面控件。修复整屏、混合缩放跨屏、菜单栏与 Dock 的截图选取，以及文字标注输入和字体选择。
- **macOS** 菜单栏菜单打开更快，可进入内置图片查看与编辑。新配置默认使用原生外观，可在设置中切换 Fluent 2。AI 抠图和 AI 擦图组件按需下载。
- 首个 **Linux 体验版**采用 x86_64 AppImage，可在 X11 和 Wayland 下截图、标注、复制、保存和贴图。桌面没有系统托盘时，可使用控制窗口。
- **Linux** 在 Wayland 下新增手动长截图。X11 可选取顶层窗口，GNOME Wayland 可用选装扩展启用这一功能。主要测试环境为 Ubuntu 26.04 GNOME Wayland。

[Linux x86_64 下载](/zh-cn/download#linux) · [AppImage 运行指南](/zh-cn/guide#linux-appimage) · [GitHub 发布说明](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.2)

## v8.4.1

- OCR、AI 抠图和 AI 擦图改为首次使用时按需下载，显示进度和实时网速，支持断点续传和代理。Windows 安装版缩小到约 13 MB。
- 第一次截图时引导你选择工具栏布局，并在同一窗口内显示 AI 组件下载进度。
- SnipArc 现已内置图片查看与编辑。在 macOS 上，打开通用安装包（DMG），将 SnipArc 拖入「应用程序」即可。
- 在中国大陆，AI 组件优先从国内镜像下载，失败时自动回退到 GitHub。
- 修复 AI 下载中途卡住、后台下载完成无提示和代理设置不生效的问题；补齐 44 条缺失翻译。

## v8.4.0 — SnipArc 首次支持 macOS

- 首个 macOS 版本支持 macOS 15.0 或更新版本。Intel 和 Apple Silicon 共用一个通用安装包（DMG），内含 SnipArc 和 ImagePerch。
- 支持区域与窗口截图、标注、贴图和离线 OCR，可从菜单栏快速进入截图和设置。
- macOS 新增登录时启动、检查更新和下载校验。更新时，打开 DMG 并替换「应用程序」中的应用。
- 长截图、录屏、GIF 录制及 WindowSift 仍可在 Windows 使用。macOS 的 AI 抠图和 AI 擦图需要配套运行库与模型。
- 更新下载中断时保留已下载部分，以便续传。

## v8.3.0

- 新增应用内反馈和评分，支持功能投票、首次体验反馈和后续联系。
- 默认文件名增加 `SnipArc_` 前缀，格式为 `SnipArc_YYYY-MM-DD_HH-mm-ss.png`，方便识别截图来源。
- 快速保存、自动保存和贴图备份改用原子写入，避免磁盘空间不足时留下不完整文件。
- 录屏结果窗口和截图会话会自动避开 SnipArc 自身窗口。
- 修复大型表格的 UI 自动化识别超时。改用 MSAA 命中测试后，识别耗时由 195 毫秒以上降至约 5 毫秒。
- 截图后出现的外部窗口会被正确跳过，并重新检测可捕获窗口。
- 修复鼠标移动事件丢失导致识别框停在旧位置的问题。

## v8.2.0

- 贴图新增 AI 抠图、AI 擦图和离线 OCR，支持直接在图上选字复制。
- 支持自定义贴图鼠标操作，改进工具栏提示与贴纸快捷位布局。
- 改进启动热键重试，新增体验反馈与脱敏诊断包导出。

## v7.20.8

历史条目。网站当前的产品截图来自 SnipArc v7.20.9；本条目不表示 v7.20.8 是最新软件版本。

页面展示的截图流程包括框选区域、添加标注，以及复制或保存结果。具体功能与附带资源以使用的软件版本为准。

## 需要帮助？

[选择下载方式](/zh-cn/download)或[查看使用帮助](/zh-cn/faq)。
