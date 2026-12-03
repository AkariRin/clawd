import questIndex from '../assets/clawd/clawd-quest-anims/index.json'

export interface AssetItem {
  /** 相对 src/assets/clawd 的路径，同时作为加载 key */
  key: string
  title: string
  desc: string
  meta: string
  /** 下载时保存的文件名，用人类可读的写法而不是构建后的 hash */
  download: string
  kind?: 'image' | 'video'
}

export interface AssetGroup {
  id: string
  title: string
  hint: string
  items: AssetItem[]
}

const questMeta = new Map<string, string>(
  questIndex.map((q) => [q.name, `${q.w}×${q.h}px · ${q.frames} 帧 @${q.fps}fps`]),
)

const QUEST_NOTE: Record<string, string> = {
  Walking: '行走循环',
  Running: '奔跑循环',
  CrabWalking: '横向快走（crabRun）',
  Waving: '招手',
  Jumping: '跳跃',
  JumpingHappy: '开心跳（开场 startHop）',
  LookingAround: '左右张望',
  LookingAroundEyesOnly: '只动眼睛的张望',
  Swaying: '摇摆',
  Pointing: '指向某处',
  Turning: '转身',
  Hula: '呼啦圈舞',
  DancingHappy: '开心跳舞',
  BreakDancing: '街舞（片尾）',
  Meditating: '打坐冥想',
  Desktop: '在台式机前打字（循环 15–75 帧）',
  Laptop: '在笔记本前打字（循环 17–33 帧）',
  Excited: '兴奋',
  Facepalm: '捂脸',
  Thinking: '思考',
  Lightbulb: '灵光一现（头顶灯泡）',
  Disappointed: '失望',
  Dizzy: '晕头转向',
  Spark: '闪光特效',
  Confetti: '彩纸屑特效',
}

const QUEST_ORDER = [
  'Walking',
  'Running',
  'CrabWalking',
  'Waving',
  'Jumping',
  'JumpingHappy',
  'LookingAround',
  'LookingAroundEyesOnly',
  'Swaying',
  'Pointing',
  'Turning',
  'Hula',
  'DancingHappy',
  'BreakDancing',
  'Meditating',
  'Excited',
  'Facepalm',
  'Thinking',
  'Lightbulb',
  'Disappointed',
  'Dizzy',
  'Desktop',
  'Laptop',
  'Spark',
  'Confetti',
]

function questItem(name: string): AssetItem {
  return {
    key: `clawd-quest-anims/${name}.gif`,
    title: name,
    desc: QUEST_NOTE[name] ?? 'Clawd Quest 精灵动画',
    meta: questMeta.get(name) ?? '',
    download: `Clawd-Quest-${name}.gif`,
  }
}

export const groups: AssetGroup[] = [
  {
    id: 'lottie',
    title: '一、新对话页动画',
    hint: 'Lottie 矢量动画逐帧渲染成的 GIF，源画布 2750×1850，页面里显示为 80×80px。',
    items: [
      {
        key: 'clawd-laptop.gif',
        title: 'Clawd-Laptop',
        desc: '默认态：趴在笔记本上敲键盘，播完停在最后一帧',
        meta: '2750×1850 · 43 帧 @12fps',
        download: 'Clawd-Laptop.gif',
      },
      {
        key: 'clawd-snooze.gif',
        title: 'Clawd-Snooze',
        desc: '窗口聚焦且 60 秒无输入：睡着并冒 Zzz',
        meta: '2750×1850 · 55 帧 @12fps',
        download: 'Clawd-Snooze.gif',
      },
      {
        key: 'clawd-stretching.gif',
        title: 'Clawd-Stretching',
        desc: '从睡眠中被鼠标或键盘唤醒：伸懒腰',
        meta: '2750×1850 · 72 帧 @12fps',
        download: 'Clawd-Stretching.gif',
      },
      {
        key: 'clawd-crabwalking.gif',
        title: 'Clawd-CrabWalking',
        desc: '预览面板“开发服务器未启动”提示',
        meta: '2750×1850 · 20 帧 @12fps',
        download: 'Clawd-CrabWalking.gif',
      },
    ],
  },
  {
    id: 'quest',
    title: '二、Clawd Quest 精灵动画',
    hint: '离线错误页小游戏的像素画，调色板 + 帧差编码，画布 16–41px，放大 8 倍显示。',
    items: QUEST_ORDER.map(questItem),
  },
  {
    id: 'remote',
    title: '三、服务端下发资源',
    hint: 'asar 里只有路径，图片由 claude.ai 下发，已按原始分辨率保存。',
    items: [
      {
        key: 'remote-clawd-assets/Clawd-Waving.gif',
        title: 'Clawd-Waving',
        desc: '团队邀请卡：挥手',
        meta: '2750×1850 · 17 帧',
        download: 'Clawd-Waving.gif',
      },
      {
        key: 'remote-clawd-assets/Clawd-Still.png',
        title: 'Clawd-Still',
        desc: '同卡的减少动态版（静态）',
        meta: '2750×1850',
        download: 'Clawd-Still.png',
      },
      {
        key: 'remote-clawd-assets/Clawd-Lurking.gif',
        title: 'Clawd-Lurking',
        desc: '激活奖励卡右上角探头',
        meta: '1189×800 · 67 帧',
        download: 'Clawd-Lurking.gif',
      },
      {
        key: 'remote-clawd-assets/Clawd-RacingCar.gif',
        title: 'Clawd-RacingCar',
        desc: '设置页 persona：开赛车',
        meta: '1189×800 · 48 帧',
        download: 'Clawd-RacingCar.gif',
      },
      {
        key: 'remote-clawd-assets/Clawd-Dancing.gif',
        title: 'Clawd-Dancing',
        desc: 'Code 庆祝页：跳舞',
        meta: '2750×1850 · 20 帧',
        download: 'Clawd-Dancing.gif',
      },
      {
        key: 'remote-clawd-assets/clawd.svg',
        title: 'clawd.svg',
        desc: '标准 Clawd 标识，GitHub 同步弹窗图标',
        meta: '66×52 矢量',
        download: 'clawd.svg',
      },
    ],
  },
  {
    id: 'extra',
    title: '四、视频与逐帧接触表',
    hint: '安装引导卡里的视频版本，以及从 Lottie 源数据逐帧重绘的接触表。',
    items: [
      {
        key: 'install-hub-clawd-laptop.webm',
        title: 'clawd-laptop.webm',
        desc: '安装引导卡片里的 Clawd-Laptop 视频版',
        meta: '2750×1850 · webm',
        download: 'Clawd-Laptop.webm',
        kind: 'video',
      },
      {
        key: 'clawd_laptop_sheet.png',
        title: 'Clawd-Laptop 接触表',
        desc: '全部 43 帧并排，用于核对逐帧渲染结果',
        meta: '逐帧接触表',
        download: 'Clawd-Laptop-frames.png',
      },
      {
        key: 'clawd_snooze_sheet.png',
        title: 'Clawd-Snooze 接触表',
        desc: '全部 55 帧并排',
        meta: '逐帧接触表',
        download: 'Clawd-Snooze-frames.png',
      },
      {
        key: 'clawd_stretch_sheet.png',
        title: 'Clawd-Stretching 接触表',
        desc: '全部 72 帧并排',
        meta: '逐帧接触表',
        download: 'Clawd-Stretching-frames.png',
      },
    ],
  },
]

export const totalAssets = groups.reduce((n, g) => n + g.items.length, 0)
