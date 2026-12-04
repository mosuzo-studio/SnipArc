import type { Lang } from '~/i18n/utils';
import { siteTranslator } from '~/i18n/refresh';

export type GuideKind = 'start' | 'shortcuts' | 'troubleshooting';
type GuidePlatform = 'Windows' | 'macOS' | 'Linux';
type TroubleshootingCheck = string | { platform: GuidePlatform; text: string };

const forPlatform = (platform: GuidePlatform, text: string) => ({ platform, text });

export function getGuideContent(lang: Lang) {
  const zh = lang === 'zh-cn';
  const en = lang === 'en';
  const t = siteTranslator(lang);
  const windowsHotkeyChecks = [
    t(
      'On Windows, if SnipArc is running without administrator privileges and a window running as administrator has focus, screenshot shortcuts that use F1–F12 will not trigger. Change the screenshot shortcut to an available key combination outside F1–F12.',
      '在 Windows 上，SnipArc 以普通权限运行时，如果焦点在以管理员身份运行的窗口上，使用 F1–F12 的截图快捷键无法触发。把截图快捷键改为不使用 F1–F12 的可用组合即可。'
    ),
    t(
      'To keep your shortcut, open Settings → General, enable Run on system startup, then enable As administrator and confirm the restart.',
      '如需保留原快捷键，可打开「设置 → 常规」，先开启「开机启动」，再开启「以管理员身份」并确认重启。'
    ),
  ].map((text) => forPlatform('Windows', text));
  const captureHotkeyChecks = [
    forPlatform('Windows', t('Try starting a screenshot from the system tray.', '先从系统托盘尝试开始截图。')),
    forPlatform('macOS', t('Start a screenshot from the menu bar, or try pressing Fn+F1.', '从菜单栏开始截图，或试按 Fn+F1。')),
    forPlatform('Linux', t('Try Screenshot in the control window. On GNOME Wayland, check the active binding there.', '先在控制窗口点击「截图」。在 GNOME Wayland 下，可在此查看生效的按键。')),
  ];
  const linuxLaunchCheck = forPlatform(
    'Linux',
    t('Confirm that the x86_64 AppImage has execute permission before launching it.', '确认已为 x86_64 AppImage 添加执行权限，再尝试运行。')
  );
  const guide = {
    title: zh ? '从第一张截图开始。' : 'Start with your first capture.',
    lead: zh
      ? '用几个简单步骤，把屏幕内容变成清楚的说明。'
      : 'Turn something on your screen into a clear explanation in a few steps.',
    nav: [
      {
        key: 'start' as GuideKind,
        path: '/guide',
        title: zh ? '快速开始' : 'Quick start',
        note: zh ? '运行、截图、标注与分享' : 'Run, capture, annotate, and share',
      },
      {
        key: 'shortcuts' as GuideKind,
        path: '/guide/shortcuts',
        title: zh ? '快捷键速查' : 'Keyboard shortcuts',
        note: zh ? '找到当前操作的按键' : 'Find the keys for your next action',
      },
      {
        key: 'troubleshooting' as GuideKind,
        path: '/guide/troubleshooting',
        title: zh ? '问题排查' : 'Troubleshooting',
        note: zh ? '按现象检查，再反馈问题' : 'Check the symptoms before reporting',
      },
    ],
    steps: zh
      ? [
          {
            title: '运行 SnipArc',
            text: 'Windows 安装版按向导完成安装，便携版解压后运行 SnipArc.exe。在 macOS 上打开 DMG，把 SnipArc 拖入「应用程序」，然后启动 SnipArc。图片查看与编辑已内置。',
          },
          {
            title: '开始截图，框选需要的内容',
            text: '在 Windows 和 macOS 上，默认按 F1 开始截图。若 Mac 将 F1 用作亮度键，试按 Fn+F1，或从菜单栏选择「截图」。按 macOS 提示授权后，再拖出选区。Linux 用户可从控制窗口开始截图。',
          },
          {
            title: '用标注突出重点',
            text: '在选区工具栏选择矩形或箭头，圈出需要讨论的位置。先完成一两个重点标记，再决定是否需要更多说明。',
          },
          {
            title: '复制或保存',
            text: '在选区工具栏点击「复制」或「保存」。文字输入或 OCR 状态下，请留意当前工具的复制对象。',
          },
          {
            title: '需要对照时，试试贴图',
            text: '在选区工具栏使用贴图，让参考图留在桌面上。在 Windows 和 macOS 上，也可以复制图片后按 F3 贴图。',
          },
        ]
      : [
          {
            title: 'Run SnipArc',
            text: 'On Windows, follow the setup wizard or extract the portable package and run SnipArc.exe. On macOS, open the DMG, drag SnipArc to Applications, then launch it. The image viewer and editor are built in.',
          },
          {
            title: lang === 'en' ? 'Start a screenshot and select a region' : 'Press F1 and select a region',
            text: lang === 'en'
              ? 'On Windows and macOS, press F1 to start a screenshot. If your Mac uses F1 for brightness, press Fn+F1 or choose Screenshot from the menu bar. Grant screen capture permission when prompted. On Linux, start from the control window.'
              : 'F1 is the default capture shortcut. If your Mac uses F1 for brightness, press Fn+F1 or choose Screenshot from the menu bar. Grant screen capture permission when prompted, then drag to select an area.',
          },
          {
            title: 'Mark the important detail',
            text: 'Choose a rectangle or arrow from the selection toolbar. Start with one or two clear marks before adding more explanation.',
          },
          {
            title: 'Copy or save',
            text: 'Select Copy or Save in the selection toolbar. Text editing and OCR can change what gets copied, so check the active tool.',
          },
          {
            title: 'Keep a reference close',
            text: lang === 'en'
              ? 'Use Pin to Desktop from the selection toolbar to keep an image beside your work. On Windows and macOS, you can also copy an image and press F3 to pin it.'
              : 'After copying an image, press F3, the default paste shortcut, to pin the clipboard image to your desktop and keep it beside your work.',
          },
        ],
    shortcuts: zh
      ? [
          { group: '全局', keys: ['F1'], action: '开始截图', note: '默认全局快捷键，可在设置中查看当前绑定。' },
          { group: '全局', keys: ['F3'], action: '贴图', note: '将剪贴板中的图片贴到桌面；剪贴板需有可用图片。' },
          {
            group: '截图中',
            keys: ['Ctrl', 'C'],
            action: '复制当前内容',
            note: '普通截图时复制图片；OCR 结果活动时可能复制识别文字。',
          },
          { group: '截图中', keys: ['Ctrl', 'S'], action: '保存截图', note: '需要先有有效选区，随后选择保存位置。' },
          {
            group: '截图中',
            keys: ['Ctrl', 'Shift', 'S'],
            action: '快捷保存',
            note: '使用软件配置的快捷保存位置；请先检查保存设置。',
          },
          {
            group: '截图中',
            keys: ['Esc'],
            action: '退出当前操作',
            note: '根据状态退出当前工具或取消截图；部分工具先退出编辑状态。',
          },
        ]
      : [
          {
            group: 'Global',
            keys: ['F1'],
            action: 'Start capture',
            note: 'Default global shortcut. Check settings for your current binding.',
          },
          {
            group: 'Global',
            keys: ['F3'],
            action: 'Pin from clipboard',
            note: 'Paste a clipboard image onto your desktop. A usable image must be on the clipboard.',
          },
          {
            group: 'During capture',
            keys: ['Ctrl', 'C'],
            action: 'Copy current content',
            note: 'Copies the image in a normal capture. Active OCR results may copy recognized text instead.',
          },
          {
            group: 'During capture',
            keys: ['Ctrl', 'S'],
            action: 'Save capture',
            note: 'Requires a valid selection, then lets you choose a save location.',
          },
          {
            group: 'During capture',
            keys: ['Ctrl', 'Shift', 'S'],
            action: 'Quick save',
            note: 'Uses the configured quick-save destination. Check save settings first.',
          },
          {
            group: 'During capture',
            keys: ['Esc'],
            action: 'Leave current operation',
            note: 'Leaves the active tool or cancels capture, depending on the current state.',
          },
        ],
    problems: zh
      ? [
          {
            id: 'launch',
            title: '程序无法启动',
            checks: [
              forPlatform('Windows', '先完整解压便携包，再运行解压后的 SnipArc.exe。'),
              forPlatform('macOS', '打开 DMG，将 SnipArc 拖入「应用程序」，然后从该目录启动。升级时替换其中的 SnipArc。'),
              linuxLaunchCheck,
              '如果有错误提示，记录完整信息与软件版本；不要反复覆盖个人配置。',
            ],
          },
          {
            id: 'hotkey',
            title: '按快捷键没有反应',
            checks: [
              ...captureHotkeyChecks,
              '检查设置中的当前按键及注册状态，留意是否与其他截图工具冲突。',
              ...windowsHotkeyChecks,
              '可调整冲突按键后重试；提交反馈时说明托盘入口是否可用。',
            ],
          },
          {
            id: 'capture',
            title: '截图内容黑屏、错位或不完整',
            checks: [
              forPlatform('macOS', '先到「系统设置 → 隐私与安全性 → 录屏与系统录音」检查 SnipArc 的授权。'),
              '记录显示器数量、分辨率与缩放比例，并尝试在单个屏幕上复现。',
              '部分窗口可能限制捕获；不要为了截图关闭系统安全保护。',
            ],
          },
          {
            id: 'ocr',
            title: '无法提取文字或结果不理想',
            checks: [
              '确认当前版本包含所需的 OCR 组件与本地资源。',
              '使用清晰、字号足够大的文字区域，避开复杂背景和工具栏。',
              '记录原图语言、操作步骤和错误提示；识别后仍需人工核对结果。',
            ],
          },
          {
            id: 'recording',
            title: '录制无法开始或保存失败',
            platform: 'Windows' as const,
            checks: [
              '检查是否已经选择录制区域，以及当前录制状态。',
              '确认保存位置可写且磁盘有空间，先录制一小段中性测试内容。',
              '反馈时注明 MP4 或 GIF、录制设置和具体错误，不要发送私密录制内容。',
            ],
          },
        ]
      : [
          {
            id: 'launch',
            title: 'The app will not start',
            checks: [
              en
                ? forPlatform('Windows', 'Extract the entire portable package, then run the extracted SnipArc.exe.')
                : 'Extract the complete portable package instead of running the EXE inside an archive.',
              en
                ? forPlatform('macOS', 'Open the DMG, drag SnipArc to Applications, then launch it from there. To upgrade, replace the existing SnipArc app.')
                : 'On macOS, open the DMG, drag SnipArc to Applications, then launch it from there. To upgrade, replace the existing SnipArc app.',
              ...(en ? [linuxLaunchCheck] : []),
              'Record the complete error and app version. Avoid repeatedly overwriting your personal configuration.',
            ],
          },
          {
            id: 'hotkey',
            title: 'The capture shortcut does nothing',
            checks: [
              ...(en ? captureHotkeyChecks : [
                'Start a capture from the Windows tray or the macOS menu bar. On a Mac, you can also try Fn+F1.',
              ]),
              'Check the configured key and its registration status. Look for conflicts with other capture tools.',
              ...(en ? windowsHotkeyChecks : []),
              'Try a different binding if there is a conflict. Note whether tray capture works when reporting the issue.',
            ],
          },
          {
            id: 'capture',
            title: 'A capture is black, offset, or incomplete',
            checks: [
              en
                ? forPlatform('macOS', 'Check whether SnipArc has access in System Settings → Privacy & Security → Screen & System Audio Recording.')
                : 'On macOS, check whether SnipArc has access in System Settings → Privacy & Security → Screen & System Audio Recording.',
              'Record the number of monitors, resolution, and display scaling. Try reproducing it on one screen.',
              'Some windows restrict capture. Do not disable system security protections to work around it.',
            ],
          },
          {
            id: 'ocr',
            title: 'Text extraction fails or is inaccurate',
            checks: [
              'Check that your build includes the required OCR components and local resources.',
              'Select clear, reasonably sized text and avoid complex backgrounds and toolbars.',
              'Record the text language, steps, and error. Review recognized text before relying on it.',
            ],
          },
          {
            id: 'recording',
            title: en ? 'Recording cannot start or save' : 'Recording cannot start or save on Windows',
            platform: 'Windows' as const,
            checks: [
              'Check that you have selected a recording area and review the current recording state.',
              'Check that the output folder is writable and disk space is available. Try a short, neutral test recording.',
              'Include MP4 or GIF, recording settings, and the exact error in your report. Avoid sharing private recordings.',
            ],
          },
        ],
  };
  return {
    title: t(guide.title),
    lead: t(guide.lead),
    nav: guide.nav.map((item) => ({ ...item, title: t(item.title), note: t(item.note) })),
    steps: guide.steps.map((item) => ({ title: t(item.title), text: t(item.text) })),
    shortcuts: guide.shortcuts.map((row) => ({ ...row, group: t(row.group), action: t(row.action), note: t(row.note) })),
    problems: guide.problems.map((item) => ({
      ...item,
      title: t(item.title),
      checks: item.checks.map((check: TroubleshootingCheck) =>
        typeof check === 'string' ? { text: t(check), platform: undefined } : check
      ),
    })),
  };
}
