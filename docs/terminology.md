# SnipArc 术语与卖点口径

## 当前中英文页面补充口径（2026-11-29）

帮助导航采用：帮助中心 / Help center、快速开始 / Quick start、快捷键速查 / Keyboard shortcuts、问题排查 / Troubleshooting。它们是网站内容分类，不新增软件能力。默认 F1、F3 依据 `src/core/AppSettings.cpp`；保存、复制和退出操作的上下文依据 `src/capture/OverlayController.cpp`，不能套用其他截图软件的键位。

本节对当前 SnipArc 中英文网站优先适用。下文继承资料中涉及旧 ShotxAI 路径、Lite/Standard 差异、价格、安装包大小与系统最低版本的内容，不可直接当作已确认事实发布。

官网品牌名为 SnipArc，正式域名为 https://sniparc.mosuzo.com。历史版本和实机截图按实际素材记录。

- 当前源码参考：`D:\project\research_mosuzo\SnipArc`；网站现有实机素材来自 v7.20.9 实机截图。
- v7.20.9 表示截图对应的软件版本，不自动等于最新正式发行版本；v7.20.8 更新条目保留为历史记录，不标为 Current。
- 产品名称 SnipArc；Windows 与 macOS 截图与标注工具 / screenshot and annotation tool for Windows and macOS；Qt 原生实现。
- 支持 Windows 10 / 11（x64）以及 macOS 15.0 或更新版本（Intel 与 Apple Silicon）。首个面向用户的 macOS 版本为 v8.4.0。平台要求与打包方式依据 SnipArc 提交 `c6a4c458` 的 `macos/README.md` 和打包脚本。
- 分发名称：Windows 安装版 / Windows installer（EXE）、Windows 便携版 / Windows portable（7z）、macOS 通用安装包 / macOS Universal DMG（Intel x86_64 与 Apple Silicon arm64 共用）。
- 下载 Windows 版 / Download for Windows、下载 macOS 版 / Download for macOS 对应安装包直链。所有下载 / All downloads 导向平台选择页；前往 GitHub 下载页 / View downloads on GitHub 打开发行列表。按包型优先使用最新稳定版的正式附件，查询失败时使用上次核实的 v8.4.1 附件。
- 夸克网盘备用下载 / Quark Drive (alternative download) 导向分享页；GitHub Releases 提供正式安装包与校验文件。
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
- **不承诺平台**：macOS、Linux、ARM64 支持。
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

| 简体中文 | English |
| --- | --- |
| 截图工具栏 | Capture toolbar |
| 一级工具栏 | Primary toolbar |
| 二级工具栏 | Secondary toolbars |
| 经典工具栏 | Classic toolbar |
| 完整工具栏 | Full toolbar |
| 形状、直线 / 箭头、画笔、荧光笔、马赛克 / 模糊 | Shape, Line / arrow, Pencil, Highlighter, Mosaic / blur |
| 文字、序号、放大镜、橡皮擦 | Text, Step marker, Magnifier, Eraser |

Emoji 贴纸、AI 擦图、图片翻译沿用上文术语。控件提示沿用 SnipArc 的 `ToolbarCatalog` 和 `StylePanel` 界面用语。
