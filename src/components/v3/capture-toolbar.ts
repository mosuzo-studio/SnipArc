type Label = readonly [en: string, zh: string];

type Control =
  | { kind: 'icon'; icon: string; label: Label; selected?: boolean }
  | { kind: 'slider'; value: string; label: Label; position: number }
  | { kind: 'field'; value: Label; label: Label; dropdown?: boolean }
  | { kind: 'arrow-style'; label: Label }
  | { kind: 'palette'; color: string; label: Label }
  | { kind: 'glyph'; value: string; label: Label; selected?: boolean }
  | { kind: 'emoji'; value: string; label: Label }
  | { kind: 'number'; value: string; label: Label };

interface Tool {
  icon: string;
  label: Label;
  groups: Control[][];
}

const icon = (name: string, en: string, zh: string, selected = false): Control => ({
  kind: 'icon',
  icon: name,
  label: [en, zh],
  selected,
});
const slider = (value: string, position: number, en: string, zh: string): Control => ({
  kind: 'slider',
  value,
  position,
  label: [en, zh],
});
const width = (value = '3', position = 28) => slider(value, position, 'Line width', '线宽');
const field = (value: Label, label: Label, dropdown = true): Control => ({ kind: 'field', value, label, dropdown });
const palette = (color = '#ed1c24'): Control[] => [{ kind: 'palette', color, label: ['Colors', '颜色'] }];

export const capturePalette = [
  '#000000',
  '#7f7f7f',
  '#880015',
  '#ed1c24',
  '#ff7f27',
  '#fff200',
  '#22b14c',
  '#00a2e8',
  '#3f48cc',
  '#a349a4',
  '#ffffff',
  '#c3c3c3',
  '#b97a57',
  '#ffaec9',
  '#ffc90e',
  '#efe4b0',
  '#b5e61d',
  '#99d9ea',
  '#7092be',
  '#c8bfe7',
];

// First marker in each of the app's numbering styles, including its optional variants.
export const stepStyles: { label: Label; symbols: string }[] = [
  { label: ['Arabic numerals', '阿拉伯数字'], symbols: '1' },
  { label: ['Letters', '英文字母'], symbols: 'Aa' },
  { label: ['Roman numerals', '罗马数字'], symbols: 'Ⅰⅰ' },
  { label: ['Chinese numerals', '中文数字'], symbols: '一' },
  { label: ['Greek letters', '希腊字母'], symbols: 'Αα' },
  { label: ['Chinese uppercase numerals', '中文大写数字'], symbols: '壹' },
  { label: ['Heavenly stems / Earthly branches', '天干地支'], symbols: '甲子' },
];

// Windows capture panels from StylePanel::rebuild and StylePanel::rebuildTranslate.
export const captureTools = {
  shape: {
    icon: 'shape',
    label: ['Shape', '形状'],
    groups: [
      [width()],
      [icon('rect', 'Rectangle', '矩形', true), icon('ellipse', 'Ellipse', '椭圆')],
      [icon('rect', 'Stroke / Fill', '描边 / 填充')],
      palette(),
    ],
  },
  arrow: {
    icon: 'zigzag',
    label: ['Line / arrow', '直线 / 箭头'],
    groups: [
      [width()],
      [
        icon('line', 'Line', '直线'),
        icon('arrow', 'Single arrow', '单箭头'),
        icon('arrow_double', 'Double arrow', '双向箭头'),
        icon('arrow_arc', 'Curved arrow', '弧形箭头', true),
        { kind: 'arrow-style', label: ['Arrow style', '箭头样式'] } satisfies Control,
      ],
      palette(),
    ],
  },
  pencil: {
    icon: 'pencil',
    label: ['Pencil', '画笔'],
    groups: [[width()], palette()],
  },
  highlighter: {
    icon: 'highlighter',
    label: ['Highlighter', '荧光笔'],
    groups: [
      [width('18', 40)],
      [icon('highlighter_rect', 'Rectangle block', '矩形色块', true), icon('highlighter', 'Brush', '画笔')],
      palette('#fff200'),
    ],
  },
  mosaic: {
    icon: 'mosaic',
    label: ['Mosaic / blur', '马赛克 / 模糊'],
    groups: [
      [slider('12', 36, 'Strength', '强度')],
      [icon('mosaic', 'Mosaic', '马赛克', true), icon('blur', 'Gaussian Blur', '高斯模糊')],
    ],
  },
  text: {
    icon: 'text',
    label: ['Text', '文字'],
    groups: [
      [
        icon('bold', 'Bold', '粗体'),
        icon('italic', 'Italic', '斜体'),
        icon('outline', 'Outline', '描边'),
        icon('underline', 'Underline', '下划线'),
        icon('strike', 'Strikethrough', '删除线'),
      ],
      [field(['Segoe UI', 'Segoe UI'], ['Font', '字体']), field(['24', '24'], ['Font size', '字号'])],
      palette(),
    ],
  },
  step: {
    icon: 'step',
    label: ['Step marker', '序号'],
    groups: [
      [field(['Letters', '字母'], ['Numbering type', '编号类型'])],
      [
        { kind: 'glyph', value: 'A', label: ['Uppercase', '大写'], selected: true },
        { kind: 'glyph', value: 'a', label: ['Lowercase', '小写'] },
      ],
      [icon('ellipse', 'Circle', '圆形', true), icon('rect', 'Rounded square', '圆角方形')],
      [
        icon('restart', 'Restart numbering', '重新计数'),
        field(['1', '1'], ['Starting number', '起始编号'], false),
        { kind: 'number', value: 'A', label: ['Numbering preview', '编号预览'] },
      ],
      palette(),
    ],
  },
  emoji: {
    icon: 'emoji',
    label: ['Emoji stickers', 'Emoji 贴纸'],
    groups: [
      [
        { kind: 'emoji', value: '😀', label: ['Grinning face', '咧嘴笑'] },
        { kind: 'emoji', value: '🙂', label: ['Slightly smiling face', '微笑'] },
        { kind: 'emoji', value: '😂', label: ['Face with tears of joy', '笑哭'] },
        { kind: 'emoji', value: '🤣', label: ['Rolling on the floor laughing', '大笑'] },
        { kind: 'emoji', value: '😍', label: ['Smiling face with heart-eyes', '爱心眼'] },
        { kind: 'emoji', value: '😎', label: ['Smiling face with sunglasses', '墨镜笑脸'] },
        { kind: 'emoji', value: '🤔', label: ['Thinking face', '思考'] },
        { kind: 'emoji', value: '😅', label: ['Grinning face with sweat', '汗笑'] },
        { kind: 'emoji', value: '😮', label: ['Face with open mouth', '惊讶'] },
        { kind: 'emoji', value: '😢', label: ['Crying face', '哭泣'] },
        { kind: 'emoji', value: '👍', label: ['Thumbs up', '点赞'] },
        { kind: 'emoji', value: '👎', label: ['Thumbs down', '倒赞'] },
        { kind: 'emoji', value: '👏', label: ['Clapping hands', '鼓掌'] },
        { kind: 'emoji', value: '🙏', label: ['Folded hands', '合掌'] },
        { kind: 'emoji', value: '❤️', label: ['Red heart', '红心'] },
        { kind: 'emoji', value: '🔥', label: ['Fire', '火焰'] },
        { kind: 'emoji', value: '🎉', label: ['Party popper', '庆祝'] },
        { kind: 'emoji', value: '✅', label: ['Check mark', '勾选'] },
        { kind: 'emoji', value: '⚠️', label: ['Warning', '警告'] },
        { kind: 'emoji', value: '⭐', label: ['Star', '星星'] },
      ],
      [icon('emoji', 'More emoji', '更多表情')],
    ],
  },
  magnifier: {
    icon: 'magnifier',
    label: ['Magnifier', '放大镜'],
    groups: [
      [slider('2.0×', 14, 'Magnification', '放大倍率')],
      [icon('border_solid', 'Solid', '实线', true), icon('border_dashed', 'Dashed', '虚线')],
      palette(),
    ],
  },
  eraser: {
    icon: 'eraser',
    label: ['Eraser', '橡皮擦'],
    groups: [
      [
        icon('eraser', 'Erase object', '擦除对象'),
        icon('ai_erase_rect', 'Rectangular area', '矩形区域'),
        icon('ai_erase_pen', 'Brush trail', '画笔轨迹', true),
      ],
      [width('20', 33)],
    ],
  },
  'ai-erase': {
    icon: 'ai_erase',
    label: ['AI eraser', 'AI 擦图'],
    groups: [
      [
        icon('ai_erase_pen', 'Brush', '画笔', true),
        icon('ai_erase_rect', 'Rectangle', '矩形'),
        icon('ai_erase_lasso', 'Lasso', '套索'),
      ],
      [width('24', 24)],
    ],
  },
  translate: {
    icon: 'translate',
    label: ['Image translation', '图片翻译'],
    groups: [
      [field(['Baidu · V2.0', '百度 · V2.0'], ['Translation engine', '翻译引擎'])],
      [
        field(['English', '英语'], ['Source language', '源语言']),
        icon('translate_swap', 'Swap languages', '交换语言'),
        field(['Chinese (Simplified)', '简体中文'], ['Target language', '目标语言']),
      ],
      [icon('translate_retry', 'Translate again', '重新翻译'), icon('translate_compare', 'Compare', '对照')],
    ],
  },
} satisfies Record<string, Tool>;

type ToolId = keyof typeof captureTools;
type Action = {
  icon: string;
  label: Label;
  target?: ToolId;
  shot?: 'qr' | 'ai' | 'long' | 'pin';
  tone?: 'local-ai' | 'recording' | 'extra';
};

const toolIds = Object.keys(captureTools) as ToolId[];
const forTool = (id: ToolId): Action => ({ icon: captureTools[id].icon, label: captureTools[id].label, target: id });
const annotation = toolIds.filter((id) => id !== 'ai-erase' && id !== 'translate').map(forTool);
const history: Action[] = [
  { icon: 'undo', label: ['Undo', '撤销'] },
  { icon: 'redo', label: ['Redo', '重做'] },
];
const output: Action[] = [
  { icon: 'tb_close', label: ['Cancel', '取消'] },
  { icon: 'tb_pin', label: ['Pin to Desktop', '贴图'], shot: 'pin' },
  { icon: 'tb_save', label: ['Save', '保存'] },
  { icon: 'tb_copy', label: ['Copy', '复制'] },
];

// ToolbarLayout::captureGroup puts scan first. Classic hides the entire group.
const scan: Action = { icon: 'qr', label: ['QR & barcode scanning', '二维码识别'], shot: 'qr' };

export const primaryToolbars: { label: Label; groups: Action[][] }[] = [
  { label: ['Classic toolbar', '经典工具栏'], groups: [annotation, history, output] },
  {
    label: ['Full toolbar', '完整工具栏'],
    groups: [
      annotation,
      [
        { icon: 'ai_cutout', label: ['AI cutout', 'AI 抠图'], tone: 'local-ai' },
        { ...forTool('ai-erase'), tone: 'local-ai' },
        { icon: 'extract', label: ['Offline OCR', '离线 OCR'], tone: 'local-ai', shot: 'ai' },
        { ...forTool('translate'), tone: 'extra' },
      ],
      [
        scan,
        { icon: 'scroll', label: ['Scrolling capture', '长截图'], tone: 'extra', shot: 'long' },
        { icon: 'tb_record', label: ['Screen recording', '录屏'], tone: 'recording' },
        { icon: 'tb_gif', label: ['GIF recording', 'GIF 录制'], tone: 'recording' },
      ],
      history,
      output,
    ],
  },
];
