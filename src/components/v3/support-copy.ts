import type { Lang } from '~/i18n/utils';
import { siteTranslator } from '~/i18n/refresh';

export function getSupportCopy(lang: Lang) {
  const zh = lang === 'zh-cn';
  const t = siteTranslator(lang);
  const copy = {
    title: zh ? '下载前，你可能想知道' : 'A few things before you download',
    lead: zh ? '从选择下载包到开始第一张截图。' : 'From choosing a package to taking your first screenshot.',
    items: zh
      ? [
          {
            id: 'windows',
            q: '应该下载哪个安装包？',
            a: 'Windows 10 / 11（x64）可选择安装版 EXE 或便携版 7z。macOS 15.0 或更新版本使用通用安装包（DMG），Intel 和 Apple Silicon 共用。打开 DMG 后，把 SnipArc 拖入「应用程序」。Linux 体验版使用 x86_64 AppImage，添加执行权限后即可运行。',
          },
          {
            id: 'start',
            q: '如何开始截图？',
            a: 'Windows 和 macOS 默认按 F1 开始截图。在 macOS 上也可从菜单栏截图，首次使用时按提示授权。Linux 可从控制窗口开始截图。框选后可用工具栏标注、复制或保存。',
          },
          {
            id: 'offline',
            q: '基础截图需要联网吗？',
            a: '截图、标注与复制使用本机功能。文字提取需要对应的本地识别资源；图片翻译是否联网取决于所选服务，使用前请查看软件中的服务设置。',
          },
          {
            id: 'platform-features',
            q: '各系统版本有哪些功能差异？',
            a: 'Windows 和 macOS 版均支持区域与窗口截图、标注、贴图和离线 OCR，并内置图片查看与编辑。Windows 版可用长截图、录屏与 GIF 录制。Linux 体验版在 X11 和 Wayland 下支持截图、标注、复制、保存和贴图，Wayland 下也可使用手动长截图。',
          },
          {
            id: 'feedback',
            q: '遇到问题，应该提供什么信息？',
            a: '请记录 SnipArc 版本、操作系统版本和复现步骤，并在方便时附上截图。发送前请检查图片中是否包含个人信息。',
          },
        ]
      : [
          {
            id: 'windows',
            q: 'Which download should I choose?',
            a: 'On Windows 10 or 11 (x64), choose the installer EXE or the portable 7z. On macOS 15.0 or later, use the Universal DMG for both Intel and Apple Silicon Macs. Open the DMG and drag SnipArc to Applications.' +
              (lang === 'en' ? ' For the Linux preview, make the x86_64 AppImage executable, then open it.' : ''),
          },
          {
            id: 'start',
            q: 'How do I take my first screenshot?',
            a: lang === 'en'
              ? 'On Windows or macOS, press F1 to start a screenshot. On a Mac, you can also launch a screenshot from the menu bar and grant permission when prompted. On Linux, use the control window. Select a region, then annotate, copy, or save from the toolbar.'
              : 'Press F1 to start a capture. On a Mac, you can also choose Screenshot from the menu bar and grant permission when prompted. Select a region, then annotate, copy, or save from the toolbar.',
          },
          {
            id: 'offline',
            q: 'Do basic screenshots need an internet connection?',
            a: 'Capture, annotation, and copying use local functionality. Text extraction requires the corresponding local recognition resources. Image translation may connect to a service, depending on your selected provider; check the service settings before use.',
          },
          {
            id: 'platform-features',
            q: lang === 'en' ? 'How do the platform versions differ?' : 'How do the Windows and macOS versions differ?',
            a: lang === 'en'
              ? 'Windows and macOS support region and window capture, annotation, Pin to Desktop, and offline OCR, and include an image viewer and editor. Windows offers scrolling capture, screen recording, and GIF recording. The Linux preview supports capture, annotation, copying, saving, and Pin to Desktop on X11 and Wayland, plus manual scrolling capture on Wayland.'
              : 'Both support region and window capture, annotation, Pin to Desktop, and offline OCR, and include an image viewer and editor. Scrolling capture, screen recording, and GIF recording are available on Windows.',
          },
          {
            id: 'feedback',
            q: 'What should I include in a bug report?',
            a: lang === 'en'
              ? 'Include your SnipArc version, your operating system version, and steps to reproduce the problem. A screenshot can help, but check it for personal information before sharing.'
              : 'Include your SnipArc version, your Windows or macOS version, and steps to reproduce the problem. A screenshot can help, but check it for personal information before sharing.',
          },
        ],
  };
  return {
    title: t(copy.title),
    lead: t(copy.lead),
    items: copy.items.map((item) => ({ id: item.id, q: t(item.q), a: t(item.a) })),
  };
}
