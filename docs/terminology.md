# SnipArc 术语与卖点口径

## 当前中英文页面补充口径（2026-11-29）

帮助导航采用：帮助中心 / Help center、快速开始 / Quick start、快捷键速查 / Keyboard shortcuts、问题排查 / Troubleshooting。它们是网站内容分类，不新增软件能力。默认 F1、F3 依据 `src/core/AppSettings.cpp`；保存、复制和退出操作的上下文依据 `src/capture/OverlayController.cpp`，不能套用其他截图软件的键位。

- Windows 快捷键排查：SnipArc 以普通权限运行且焦点在管理员窗口时，使用 F1–F12 的全局截图快捷键无法触发。可改用不含 F1–F12 的快捷键，或在「常规 / General」中开启「开机启动 / Run on system startup」下的「以管理员身份 / As administrator」。设置名称与从属关系依据 `src/app/PreferencesDialog.cpp` 和 `resources/i18n/sniparc_zh_CN.ts`。

本节对当前 SnipArc 中英文网站优先适用。下文继承资料中涉及旧 ShotxAI 路径、Lite/Standard 差异、价格、安装包大小与系统最低版本的内容，不可直接当作已确认事实发布。

官网品牌名为 SnipArc，正式域名为 https://sniparc.mosuzo.com。历史版本和实机截图按实际素材记录。

- 当前源码参考：`D:\project\research_mosuzo\SnipArc`；网站现有实机素材来自 v7.20.9 实机截图。
- v7.20.9 表示截图对应的软件版本，不自动等于最新正式发行版本；v7.20.8 更新条目保留为历史记录，不标为 Current。
- 产品名称 SnipArc；适用于 Windows、macOS 和 Linux 的截图与标注工具 / screenshot and annotation tool for Windows, macOS and Linux；Qt 原生实现。
- 支持 Windows 10 / 11（x64）以及 macOS 15.0 或更新版本（Intel 与 Apple Silicon）。首个面向用户的 macOS 版本为 v8.4.0。平台要求与打包方式依据 SnipArc 提交 `c6a4c458` 的 `macos/README.md` 和打包脚本。
- 分发名称：Windows 安装版 / Windows installer（EXE）、Windows 便携版 / Windows portable（7z）、macOS 通用安装包 / macOS Universal DMG（Intel x86_64 与 Apple Silicon arm64 共用）、Linux 版 / Linux（x86_64 AppImage）。
- 下载 Windows 版 / Download for Windows、下载 macOS 版 / Download for macOS 和下载 Linux 版 / Download for Linux 对应安装包直链。所有下载 / All downloads 导向平台选择页；前往 GitHub 下载页 / View downloads on GitHub 打开发行列表。按包型优先使用最新稳定版的正式附件，查询失败时使用已核验的 [v8.4.7 正式附件](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.7)。
- Linux 版支持 Wayland 和 X11 / supports Wayland and X11。面向满足运行要求的各 Linux 发行版提供同一个 x86_64 AppImage，兼容基线为 Ubuntu 24.04 x86_64，依据应用仓库的《SnipArc Linux 移植计划》和 Linux 发行说明。依据 [v8.4.2 发布说明](https://github.com/mosuzo-studio/SnipArc/releases/tag/v8.4.2)，Linux 支持在 X11 和 Wayland 下截图、标注、复制、保存及贴图，可在没有系统托盘时使用控制窗口。Wayland 支持手动长截图，X11 可选取顶层窗口，GNOME Wayland 可通过选装扩展选取顶层窗口。主要测试环境为 Ubuntu 26.04 GNOME Wayland。
- 夸克网盘下载 / Download from Quark Drive 在首页和下载详情页均指向历次发布下载包的汇总分享页。用户进入 SnipArc 文件夹后可按版本查找所需的下载包。
- 官网访问统计 / Website analytics 指通过自托管 Umami 统计官网页面浏览和下载链接点击。下载链接点击次数不代表安装包下载完成次数。
- 官网访问统计也使用 Cloudflare Web Analytics 查看访问趋势和页面性能。访问 SnipArc 官网时，Microsoft Clarity 默认以无 Cookie 模式收集有限的交互数据，用于热力图 / heatmaps。只有访客明确允许会话统计后才启用 Clarity 统计 Cookie，以支持完整的会话录制 / session recordings。用户可从中英文页脚的「统计偏好 / Analytics preferences」进入隐私政策页修改选择。
- QQ 交流群 / QQ group 使用群号 418103279，链接以 v8.4.2 发布说明为准。
- Linux AppImage 运行说明可介绍执行权限、从终端启动，以及挂载失败时用 `--appimage-extract-and-run` 提取运行。首次截图可使用控制窗口 / control window，不套用 Windows 的全局快捷键。
- 帮助中心术语：Linux 使用指南 / Linux guide，常见问题 / Frequently asked questions，通用 / General。平台分类使用 Windows、macOS、Linux。
- Linux 使用指南依据 v8.4.2 Linux 发布文档与 App 控件文案。Wayland 可通过「启用全局快捷键」/ Enable global shortcut 让桌面管理快捷键，X11 默认按 F1。Wayland 手动长截图需共享目标窗口、框选内容并逐帧添加，完成后可复制或保存 PNG。GNOME Wayland 的窗口识别扩展 / window recognition extension 可用 `--install-window-recognition` 安装，重新登录后启用。控制窗口截图取自 v8.4.2 在 Ubuntu 26.04 GNOME Wayland 的实测，界面为简体中文。
- 离线 AI 组件 / Offline AI components 按 App 文案命名，手动下载的 ZIP 称「离线 AI 组件包 / offline AI component ZIP」。手动安装以应用显示的「组件目录 / Component folder」为准，入口为「解压说明 / Installation instructions」→「打开组件目录 / Open component folder」。ZIP 保留原有目录结构并解压到目标目录。v1 发布资产含 Windows x64、macOS arm64、macOS x86_64；Windows 包含离线 OCR、AI 抠图和 AI 擦图，macOS ZIP 包含 AI 抠图与 AI 擦图所需文件。组件目录和安装流程依据 `src/ai/AiResourcePack.cpp`。
- v8.4.2 新增箭头样式 / Arrow styles 的实时预览，线身可选直线、弧线或渐细，两端可分别设置。平台修复与新增能力以该版本的 GitHub 发布说明为准。
- v8.4.3 中，Windows 与 macOS 的贴图支持通过离线 OCR 选字，并可复制文字、用荧光笔标记、加下划线、波浪线或删除线。截图时的 OCR 面板会随选区移动。Linux 修复了 Wayland 分数缩放下贴图显示过小的问题（[Issue #2](https://github.com/mosuzo-studio/SnipArc/issues/2)）。中国大陆应用内下载更新包优先尝试腾讯云镜像，失败时回退 GitHub。
- v8.4.4 发布用语为 LaTeX 公式 / LaTeX formulas、公式编辑器 / Formula editor、工具栏定制 / Toolbar customization、诊断报告 / Diagnostic report。诊断报告指发送给 SnipArc 团队的报告，保存在本地的 ZIP 称诊断包 / diagnostic package。用户点击「发送 / Send」时如保留「自动发送 / Send automatically」勾选，即授权发送此后产生的崩溃报告，可在设置中关闭。依据 `src/editor/FormulaEditor.cpp`、`src/ui/ToolbarCustomizerDialog.cpp`、`src/app/DiagnosticsReportDialog.cpp` 和简体中文语言包。
- v8.4.4 在最近 24 小时内使用过 SnipArc 且网络出口确认为中国大陆时，应用内更新下载优先使用腾讯云镜像。其余情况或镜像失败时使用 GitHub。此规则适用于应用内更新，官网安装包仍按 GitHub 正式发布附件解析。
- v8.4.4 macOS 安装包包含 LaTeX 公式描边、贴图编辑工具栏定位和截图保存闪黑的修复。Linux AppImage 修复 Wayland 下贴图编辑工具栏多余的底板。发布附件与对应平台的验收记录按 SHA-256 核对。
- v8.4.5 的二维码识别 / QR & barcode scanning 在 Windows、macOS 和 Linux 的截图和贴图中均可离线使用。贴图右键菜单中的「双击 / Double-click」可设为「切换缩略图 / Toggle thumbnail」，再次双击恢复之前的缩放比例。较大的 AI 模型可在设置中独立下载。对应 [Issue #3](https://github.com/mosuzo-studio/SnipArc/issues/3) 和 [Issue #4](https://github.com/mosuzo-studio/SnipArc/issues/4)。
- v8.4.6 的「更多箭头 / More arrows」在截图、贴图和内置图片编辑器 / built-in image editor 中共用。由预设打开时默认为无起点标记、锥形弧线和实心箭头，重新打开自定义样式时保留当前组合。撤销 / Undo、重做 / Redo 作用于标注，编辑文字时仍可单独撤销文字输入。依据应用仓库 `729306e..d742c88` 的 `StylePanel.cpp`、`AnnotationShortcuts.h`、`AddItemCommand.cpp` 和 `PinWindow.cpp`。
- v8.4.6 的软件光标 / software cursor 只在操作时显示，不会写入截图。Windows、macOS、Linux X11 可在检测到系统指针完全透明时自动补显。仅 macOS 和 Linux 提供「截图时使用软件光标 / Use a software cursor while snipping」，默认关闭，路径为「首选项 → 截图 → 选区 → 选区外观 / Preferences → Capture → Selection → Selection appearance」。Wayland 需手动开启，多屏选区预览中的「编辑或保存… / Edit or save…」打开内置图片编辑器。依据同一范围的 `PreferencesDialog.cpp`、各平台的 `CapturePointer` 实现、`SnipController.cpp` 与简体中文语言包。其余 13 种语言的 v8.4.6 语言包未提供上述三个控件的译名，引用「更多箭头」「截图时使用软件光标」「编辑或保存…」时保留界面显示的英文。
- v8.4.7 的「预选框 / selection outline」指截图时自动识别窗口或控件后、点击确定之前的边框。快速保存 / quick save 直接写入设定目录，另存为 / Save As 让用户选择文件名和目录。Windows 和 Linux 分别使用 `Ctrl+Shift+S`、`Ctrl+S`，macOS 分别使用 `⇧⌘S`、`⌘S`。Wayland 多显示器预览也支持这两项操作。
- v8.4.7 的「工具栏大小 / Toolbar size」有 80%、90%、100%、110%、125% 五档。「一级工具栏图标 / Primary toolbar icons」可选「轻量 / Lightweight」（默认）或「经典 / Classic」。拖动贴图任意一条边或一个角可等比缩放。对应 [Issue #5](https://github.com/mosuzo-studio/SnipArc/issues/5) 和 [Issue #6](https://github.com/mosuzo-studio/SnipArc/issues/6)。
- v8.4.7 的「静默识别 / Silent recognition」位于「文字与图像处理 / Text & Image Processing」的「文字识别 / Text recognition」。开启「截图后自动提取文字 / Extract text automatically after capture」后，可在「识别方式 / Recognition mode」中选择。Windows 需离线 AI 组件，macOS 使用 Apple Vision，Linux 体验版内置 Tesseract，支持简体中文和英文。对应 [Issue #7](https://github.com/mosuzo-studio/SnipArc/issues/7)。
- v8.4.7 可在「常规 → 常用行为 / General → Common behavior」隐藏托盘图标 / tray icon（macOS 为菜单栏图标 / menu bar icon）。「打开设置 / Open settings」快捷键默认未绑定。菜单分组沿用「管理贴图 / Manage pinned images」和「帮助与反馈 / Help and feedback」。用词和功能范围依据应用仓库 `d742c88..125cbec` 的设置、截图、贴图和平台实现。
- README 可用「截图快、功能丰富、安装包轻巧」/ “Fast capture, a full set of tools, and a lightweight installer”。速度以「优雅简洁」框选松手即复制和「所见即所得」在选区内标注为例。各平台的功能范围分别说明。
- [v8.4.5 正式附件](https://github.com/mosuzo-studio/SnipArc/releases/expanded_assets/v8.4.5)按 GitHub 显示，Windows x64 安装版 / Windows x64 installer 为 13.8 MB，Windows x64 便携版 / Windows x64 portable 为 11.6 MB。可概括为「10 MB 级」，注明平台和实际体积，链接到对应版本的正式附件。离线 AI 组件单独下载。其他平台和版本的体积按各自附件核实。
- README 的 macOS 桌面与功能截图来自应用仓库 `docs/media/macos/` 的中英文实拍素材。Linux 截图与标注示例取自 SnipArc v8.4.5 在 Ubuntu 26.04 LTS 虚拟机的 GNOME Wayland 桌面实测。中英文版分别展示对应语言的系统「关于」/ About 页面。
- 从 v8.4.1 起，SnipArc 内置图片查看与编辑 / Image viewer & editor。macOS 用户打开通用安装包后，将 SnipArc 拖入「应用程序」。v8.4.0 中同时安装 SnipArc 与 ImagePerch 的步骤仅适用于该历史版本。
- macOS 提供区域与窗口截图、标注、贴图、离线 OCR 及图片翻译。图片翻译需要联网及可用服务，AI 抠图与 AI 擦图取决于可用运行库和模型。长截图、录屏与 GIF 录制、系统音频采集、子控件识别及 WindowSift 属于平台差异。
- 安装版与便携版是分发方式，不据此推断授权与功能差异。不展示未经核实的 Lite/Standard 比较、免费期限、安装包大小或未来平台路线图。
- 文字提取 / Extract text 是下文离线 OCR 的用户操作表达，不新增独立软件能力。其他功能名沿用下文约定。
- 不将基础截图的本地处理概括为所有功能绝不联网；图片翻译等服务以实际配置为准。不承诺未经核实的反馈响应时限。
- 其余 13 种语言本轮保留既有文案；本节不表示已对其进行完整事实审查。

站点（首页、关于、版本、FAQ、changelog、README、15 语言页面）与 App 界面必须说同一套词。本文件是**站点侧的唯一术语来源**：新词先在这里登记，再写进任何页面。

- 事实依据（唯一权威）：App 语言包 `D:\project\research\ShotxAI\src\i18n\{zh-CN,en,zh-TW,ja,pt-BR,es,de,fr,it,ko,ru,ar,nl,pl,sv}.js`
- 对外事实红线：App 仓库 `docs/推广文案/00-事实基线.md`（本节只摘录站点会踩到的部分，冲突时以它为准）
- **规则：一个功能只有一个名词，动词可以自由。**「不再使用」列里的词不得再出现在任何对外文案里。

## 1. 卖点分层（页面结构也照这个来）

| 层  | 内容                                                                                                 | 出现在                              |
| --- | ---------------------------------------------------------------------------------------------------- | ----------------------------------- |
| L1  | 截图（含两种完成模式）、长截图、贴图、录屏 & GIF、AI 能力（AI 抠图 / AI 擦图 / 离线 OCR / 图片翻译） | 首屏胶囊 + 首屏下方的模式卡         |
| L2  | 标注 10 件套、二维码识别、自定义截图、图片编辑、演示模式                                             | 功能区（左右交替图文段 / 图标清单） |
| L3  | 快捷键自定义、历史记录、多显示器与 HiDPI、深色模式、轻量、15 语言、应用内自动更新                    | 细节列表 / FAQ                      |

首屏胶囊取 L1 五项；判断规则：**能各自用「一张图 + 一句话」讲清、且不是别的功能的一小步** 才进胶囊。

关于页的版式例外：「核心能力」（L1 区）把 离线 OCR 单列一张卡，AI 一张收窄为「AI 抠图与擦图 / AI cutout & eraser」；「更多能力」（L2 区）在 L2 之外再给 图片翻译 一张独立卡片，并把 多显示器、深色模式（L3）也收进同一区。其余页面仍按本表分层。

## 2. 核心功能（L1）

| 站点名词   | English                      | 允许的动作词                   | 不再使用                               | App 键名（zh / en）                                                                    |
| ---------- | ---------------------------- | ------------------------------ | -------------------------------------- | -------------------------------------------------------------------------------------- |
| 截图       | Screenshot                   | 框选、截取、吸附、检测窗口     | 截屏、抓图（正文口语可，但不作功能名） | `modebar.shot` = 截图 / Screenshot                                                     |
| 长截图     | Scrolling capture            | 滚动、自动滚动、拼接           | **滚动截图**（旧写法）                 | `modebar.long` = 长截图 / Scrolling Capture                                            |
| 贴图       | Pin to Desktop（短标签 Pin） | 钉、钉在桌面、悬浮、缩放、翻转 | **钉图**（旧写法）                     | `toolbar.pin` = 钉在桌面 / Pin to Desktop                                              |
| 录屏       | Screen recording             | 录制、导出、无时长限制         | 视频录制                               | `modebar.rec` = 录屏 / Record                                                          |
| GIF 录制   | GIF recording                | 录制、导出、帧率               | GIF 动图、动图录制                     | `modebar.gif` = GIF 录制 / GIF Recording                                               |
| AI 抠图    | AI cutout                    | 抠出、去背景、透明底           | 智能抠图、一键去背                     | `toolbar.cutout` = AI 抠图 / AI Cutout                                                 |
| AI 擦图    | AI eraser                    | 擦除、补全、去水印             | **AI 修图**、智能擦除                  | `toolbar.aiErase` = AI 擦图 / AI Erase                                                 |
| 离线 OCR   | Offline OCR                  | 提取文字、识别                 | OCR 文字识别（旧的叠词写法）           | `toolbar.extract` = 提取文字 / Extract Text；`ocr.title` = 文字识别 / Text Recognition |
| 图片翻译   | Image translation            | 翻译                           | 翻译截图                               | `toolbar.translate` = 翻译 / Translate                                                 |
| 二维码识别 | QR & barcode scanning        | 识别、扫码                     | 二维码扫描                             | `modebar.qrcode` = 二维码识别 / QR Code                                                |

英文口径：站点名词沿用 App 的英文标签（Title Case，如 Pin to Desktop / AI Cutout / Scrolling Capture）；正文里可用句首大写与短形式（pin、AI cutout、AI eraser）；changelog 保留 App 自己的英文说法（long screenshot、pin window）。中文侧同理：名词唯一（贴图 / 长截图 / AI 擦图 / 离线 OCR），动词自由。

**录屏与 GIF 的呈现规则**：App 里这是模式栏的两个独立模式（`modebar.rec` = 录屏、`modebar.gif` = GIF 录制），两个名字都保留；但**站点的标题位（首屏胶囊、模式卡标题、页脚链接）只写「录屏」**，GIF 放到正文里讲（如「一键导出 MP4 或 GIF」）。**例外（2026-09-28 起，仅两处）**：关于页 L1「核心能力」的卡片、首页「日常三件事」区块的录屏卡，标题写作「录屏 & GIF / Recording & GIF」。

「离线 OCR」的措辞边界：可以说 OCR、AI 抠图、AI 擦图**本地处理、不上传**；**不得**泛化成「截图和录屏数据都不会离开电脑」——图片翻译会把图像发给第三方服务（详见 §5）。

## 3. 两种完成模式（截图收尾方式）

| 站点名词   | English       | 含义                                           | App 键名                               |
| ---------- | ------------- | ---------------------------------------------- | -------------------------------------- |
| 优雅简洁   | Elegant       | 框选完成即复制到剪贴板并弹通知，点通知进编辑器 | `settings.capture.captureDoneNotify`   |
| 所见即所得 | Live annotate | 框选完成立即显示标注工具栏，不切窗口完成编辑   | `settings.capture.captureDoneAnnotate` |

统称「两种完成模式」（App 首次使用弹窗标题即「截图支持两种完成模式」）。**不要**再造「简洁模式 / 工具栏模式」这类第三套名字。

## 4. 二级与三级功能

| 站点名词                                  | English                                                    | 备注 / App 键名                                                                                                                         |
| ----------------------------------------- | ---------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| 标注工具                                  | annotation tools                                           | `toolbar.*`：矩形/椭圆、直线/箭头、画笔、荧光笔、马赛克/模糊、文字、序号、表情贴纸、放大镜、橡皮擦（顺序与 App 一级工具栏一致）         |
| 表情贴纸                                  | Emoji stickers                                             | `toolbar.emoji` = 表情贴纸 / Emoji Sticker（标注十件套之一）；站点标题位（关于页卡片、首页能力清单）写作「Emoji 贴纸 / Emoji stickers」 |
| 自定义截图                                | Custom capture                                             | `customShot.title`                                                                                                                      |
| 图片编辑                                  | Image editor                                               | `editor.windowTitle` = 图片编辑器；关于页标题写作「图片查看与编辑 / Image viewer & editor」                                             |
| 演示模式                                  | Presentation Mode                                          | `settings.hotkey.demoKey`                                                                                                               |
| 历史记录                                  | History                                                    | `history`                                                                                                                               |
| 二维码识别                                | QR & barcode scanning                                      | 见 §2（受众窄，不进首屏胶囊）                                                                                                           |
| 快捷键自定义 / 多显示器 / 深色模式 / 轻量 | custom shortcuts / multi-monitor / dark mode / lightweight | 站点侧表述，App 内见「设置 → 通用 / 桌面」                                                                                              |

## 5. 对外表述红线（违反即回退）

摘自事实基线 §3/§4，站点文案同样适用：

- **不写价格**：售价、免费范围、买断或订阅方案（客户端尚未形成一致的授权实现）。
- **不写**：源代码许可证、下载量 / 用户量 / 转化率 / 收入、GitHub stars 之类的旧社会证明。
- **不做不可证明的定位**：「唯一」「最强」「行业领先」「Windows 版某某」等。
- **不做竞品横评**：与 Snipaste / ShareX / Snagit 等的功能或价格对比，除非发布前逐项实测并留证据。
- **不承诺额外平台或架构**：以本文件开头登记的系统、架构与体验版范围为准。
- **不用无测试条件的数字**：「一秒完成」「效率提升三倍」这类；引用项目内基准必须写明限定语（例：68.2% 提速须写作「项目内 Windows 双屏基准」）。
- **隐私表述不得绝对化**：禁用「实际图像或视频数据不会离开电脑」「全部本机完成」「不用联网」这类写法；涉及图片翻译等功能时必须说明数据去向。
- **不统称开源/可商用**：软件许可、模型许可（如默认抠图模型的非商用条款）需分别说明。
- 安装包体积、系统最低版本、代码签名等**未与当前对外资料统一确认前**不写进正文；站点若要写，先在此登记并确认依据。
- **例外（2026-09-29，他点名）**：首页信任条第 5 格显示 GitHub Release 的实时下载量。口径＝GitHub 报的**全部 release 资产**下载数（含更新器自取的 build-info.json / checksums.txt；**不含 Microsoft Store 渠道**——该限制 2026-09-30 起不再写进页面文案，只在 hover 说明来源）。构建期取数（失败时用仓库内 `src/data/download-count.json` 记录的上一次成功值），访客浏览器再用同一接口刷新。除这一格外，本节红线照旧。

## 6. 维护方式

1. 改术语：先查 App 语言包 → 更新本表 → 再改页面文案（15 语言同步时取同一键名，不自行翻译）。
2. 新增卖点：先判断进 L1/L2/L3 哪一层，再决定它出现在首屏、功能区还是细节列表。
3. 站点与 App 用词不一致时，以 App 语言包为准；App 也没有的词，先在本表登记再使用。

## v8.2.0 发布术语

- 体验反馈 / In-app feedback
- 脱敏诊断包 / Redacted diagnostics package
- 贴纸快捷位 / Sticker shortcuts

## 截图工具栏展示

| 简体中文                                       | English                                                 |
| ---------------------------------------------- | ------------------------------------------------------- |
| 截图工具栏                                     | Capture toolbar                                         |
| 一级工具栏                                     | Primary toolbar                                         |
| 二级工具栏                                     | Secondary toolbars                                      |
| 经典工具栏                                     | Classic toolbar                                         |
| 完整工具栏                                     | Full toolbar                                            |
| 形状、直线 / 箭头、画笔、荧光笔、马赛克 / 模糊 | Shape, Line / arrow, Pencil, Highlighter, Mosaic / blur |
| 文字、序号、放大镜、橡皮擦                     | Text, Step marker, Magnifier, Eraser                    |

Emoji 贴纸、AI 擦图、图片翻译沿用上文术语。控件提示沿用 SnipArc 的 `ToolbarCatalog` 和 `StylePanel` 界面用语。

v8.4.2 直线 / 箭头二级工具栏的预设为直线 / Line、单箭头 / Single arrow、双向箭头 / Double arrow、弧形箭头 / Curved arrow。样式 / Style 面板按应用界面使用起点 / Start、杆身 / Shaft、终点 / End 和实时预览 / Live preview。

官网的弧形箭头示例默认展示「无 / None、锥形弧线 / Tapered arc、实心箭头 / Solid arrowhead」。这是网页的演示选项。客户端 `ArrowAppearance::curvedArrow()` 使用等宽弧线 / Arc。

Emoji 贴纸快捷位依据 `ToolController::quickEmojiList` 展示。客户端实际显示数量随工具栏宽度变化，「更多表情 / More emoji」仍可使用。

- v8.4.5 的 Windows 完整工具栏把「二维码识别 / QR & barcode scanning」放在图片翻译之后、长截图之前。经典工具栏默认隐藏这一组。点击后显示识别结果，可复制部分或全部文字，在「扫码历史 / QR and barcode history」回看本次运行的记录。它是独立操作，没有对应的二级工具栏。依据 `src/ui/ToolbarLayout.cpp`、`src/ui/ToolBar.cpp` 和 `src/app/CaptureExtras.cpp`。官网门票示例为 Linux 中英文实机截图。
- 「文字 / Text」标注的 ƒ(x) 按钮在文字框旁，打开「公式编辑器 / Formula editor」，支持行内 / Inline 和独立公式 / Display 两种排版。依据 `src/editor/TextEditBox.cpp` 及 `src/editor/FormulaEditor.cpp`。
- `src/assets/images/real/windows-8.4.5/` 取自 Windows 版 v8.4.5 的原生 Qt 窗口（`ToolbarCustomizerDialog` 和 `FormulaEditor`，浅色、200% 缩放）。工具栏定制按 15 种界面语言分别截图。「日常标注 / Everyday markup」为演示用的自定义方案，隐藏双向箭头和弧形箭头。公式编辑器展示一元二次方程的求根公式，完全相同的截图共用英文原图。保留客户端实际显示的英文控件。
- 首页其余实机示例沿用各语言 README 的素材选择。简体中文与繁體中文使用中文原图，其余语言使用英文原图。标题、图注、替代文字和网页交互控件按页面语言翻译。
- 二级工具栏预览依据 `src/ui/StylePanel.cpp` 与简体中文语言包。箭头两端可选无 / None、圆点 / Dot、实心箭头 / Solid arrowhead、开放箭头 / Open arrowhead，杆身可选等宽直线 / Straight、等宽弧线 / Arc、锥形直线 / Tapered straight、锥形弧线 / Tapered arc。序号可选阿拉伯数字 / Arabic numerals、英文字母 / Letters、罗马数字 / Roman numerals、中文数字 / Chinese numerals、希腊字母 / Greek letters、中文大写数字 / Chinese uppercase numerals、天干地支 / Heavenly stems / Earthly branches。
