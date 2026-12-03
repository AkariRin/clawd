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

/** Quest 精灵动画：描述 + 「尺寸 · 帧数 · 时长」，数值取自素材文件本身 */
const QUEST: Record<string, [desc: string, meta: string]> = {
  Walking: ['行走循环', '192×144px · 23 帧 · 2.8s'],
  Running: ['奔跑循环', '200×136px · 17 帧 · 2.2s'],
  CrabWalking: ['横向快走', '192×136px · 17 帧 · 2.2s'],
  Waving: ['招手', '192×168px · 14 帧 · 1.9s'],
  Jumping: ['跳跃', '192×240px · 13 帧 · 2.3s'],
  JumpingHappy: ['开心地跳', '192×240px · 14 帧 · 2.3s'],
  LookingAround: ['左右张望', '192×128px · 23 帧 · 3.1s'],
  LookingAroundEyesOnly: ['只动眼睛的张望', '192×128px · 13 帧 · 4.0s'],
  Swaying: ['摇摆', '224×136px · 19 帧 · 4.5s'],
  Pointing: ['指向某处', '224×168px · 33 帧 · 4.0s'],
  Turning: ['转身', '192×136px · 8 帧 · 3.0s'],
  Hula: ['呼啦圈舞', '240×128px · 30 帧 · 4.9s'],
  DancingHappy: ['开心跳舞', '192×136px · 20 帧 · 3.8s'],
  BreakDancing: ['街舞', '272×256px · 93 帧 · 12.5s'],
  Meditating: ['打坐冥想', '192×128px · 14 帧 · 5.5s'],
  Desktop: ['在台式机前打字', '288×128px · 52 帧 · 7.6s'],
  Laptop: ['在笔记本前打字', '272×184px · 36 帧 · 4.0s'],
  Excited: ['兴奋', '192×136px · 19 帧 · 2.4s'],
  Facepalm: ['捂脸', '192×128px · 14 帧 · 3.4s'],
  Thinking: ['思考', '192×232px · 23 帧 · 3.6s'],
  Lightbulb: ['灵光一现（头顶灯泡）', '192×256px · 19 帧 · 4.7s'],
  Disappointed: ['失望', '192×144px · 27 帧 · 4.1s'],
  Dizzy: ['晕头转向', '224×136px · 21 帧 · 3.9s'],
  Spark: ['闪光特效', '280×248px · 58 帧 · 6.5s'],
  Confetti: ['彩纸屑特效', '328×296px · 30 帧 · 3.3s'],
}

function questItem(name: string): AssetItem {
  const [desc, meta] = QUEST[name] ?? ['Clawd Quest 精灵动画', '']
  return {
    key: `clawd-quest-anims/${name}.gif`,
    title: name,
    desc,
    meta,
    download: `Clawd-Quest-${name}.gif`,
  }
}

export const groups: AssetGroup[] = [
  {
    id: 'work',
    title: '工作状态',
    hint: '趴在笔记本上敲键盘的默认动作，新对话页待机、安装引导卡片和 Quest 打字场景各有一个版本',
    items: [
      {
        key: 'clawd-laptop.gif',
        title: 'Clawd-Laptop',
        desc: '新对话页默认态：趴在笔记本上敲键盘，播完停在最后一帧',
        meta: '213×147px · 36 帧 · 4.5s',
        download: 'Clawd-Laptop.gif',
      },
      {
        key: 'install-hub-clawd-laptop.webm',
        title: 'clawd-laptop.webm',
        desc: '安装引导卡片里同一动作的视频版',
        meta: '2750×1850px · 视频 · 3.6s',
        download: 'Clawd-Laptop.webm',
        kind: 'video',
      },
      questItem('Desktop'),
      questItem('Laptop'),
    ],
  },
  {
    id: 'rest',
    title: '休息与放松',
    hint: '窗口长时间没有输入后睡着、被唤醒时伸懒腰，以及打坐和静态姿态',
    items: [
      {
        key: 'clawd-snooze.gif',
        title: 'Clawd-Snooze',
        desc: '窗口聚焦且 60 秒无输入：睡着并冒 Zzz',
        meta: '165×147px · 17 帧 · 5.5s',
        download: 'Clawd-Snooze.gif',
      },
      {
        key: 'clawd-stretching.gif',
        title: 'Clawd-Stretching',
        desc: '从睡眠中被鼠标或键盘唤醒：伸懒腰',
        meta: '189×129px · 34 帧 · 6.8s',
        download: 'Clawd-Stretching.gif',
      },
      questItem('Meditating'),
      {
        key: 'remote-clawd-assets/Clawd-Still.png',
        title: 'Clawd-Still',
        desc: '同一张卡片的静态版，供减少动态效果时使用',
        meta: '2750×1850px · 静态',
        download: 'Clawd-Still.png',
      },
    ],
  },
  {
    id: 'move',
    title: '移动',
    hint: '行走、奔跑、横着快走和跳跃，出现在新对话页、Quest 与预览面板',
    items: [
      questItem('Walking'),
      questItem('Running'),
      questItem('CrabWalking'),
      {
        key: 'clawd-crabwalking.gif',
        title: 'Clawd-CrabWalking',
        desc: '预览面板「开发服务器未启动」提示',
        meta: '153×111px · 17 帧 · 2.6s',
        download: 'Clawd-CrabWalking.gif',
      },
      questItem('Jumping'),
      questItem('JumpingHappy'),
    ],
  },
  {
    id: 'greet',
    title: '见面与互动',
    hint: '挥手、探头、张望、转身和指向，Clawd 主动搭理你的那一类动作',
    items: [
      questItem('Waving'),
      {
        key: 'remote-clawd-assets/Clawd-Waving.gif',
        title: 'Clawd-Waving',
        desc: '团队邀请卡上的挥手，比像素版更精细',
        meta: '2750×1850px · 17 帧 · 1.4s',
        download: 'Clawd-Waving.gif',
      },
      {
        key: 'remote-clawd-assets/Clawd-Lurking.gif',
        title: 'Clawd-Lurking',
        desc: '激活奖励卡右上角探头',
        meta: '1189×800px · 67 帧 · 5.6s',
        download: 'Clawd-Lurking.gif',
      },
      questItem('LookingAround'),
      questItem('LookingAroundEyesOnly'),
      questItem('Pointing'),
      questItem('Turning'),
    ],
  },
  {
    id: 'emotion',
    title: '情绪反应',
    hint: 'Quest 剧情里的表情：兴奋、捂脸、思考、灵光一现、失望和晕头转向',
    items: [
      questItem('Excited'),
      questItem('Facepalm'),
      questItem('Thinking'),
      questItem('Lightbulb'),
      questItem('Disappointed'),
      questItem('Dizzy'),
    ],
  },
  {
    id: 'dance',
    title: '舞蹈与庆祝',
    hint: '摇摆、呼啦圈、街舞，以及设置页和 Code 庆祝页里的表演',
    items: [
      questItem('Swaying'),
      questItem('Hula'),
      questItem('DancingHappy'),
      questItem('BreakDancing'),
      {
        key: 'remote-clawd-assets/Clawd-Dancing.gif',
        title: 'Clawd-Dancing',
        desc: 'Code 庆祝页：跳舞',
        meta: '2750×1850px · 20 帧 · 3.3s',
        download: 'Clawd-Dancing.gif',
      },
      {
        key: 'remote-clawd-assets/Clawd-RacingCar.gif',
        title: 'Clawd-RacingCar',
        desc: '设置页 persona：开赛车',
        meta: '1189×800px · 48 帧 · 4.0s',
        download: 'Clawd-RacingCar.gif',
      },
    ],
  },
  {
    id: 'fx',
    title: '特效与标识',
    hint: 'Quest 里的粒子特效，以及标准的 Clawd 标识',
    items: [
      questItem('Spark'),
      questItem('Confetti'),
      {
        key: 'remote-clawd-assets/clawd.svg',
        title: 'clawd.svg',
        desc: '标准 Clawd 标识，GitHub 同步弹窗的图标',
        meta: '66×52px · 矢量',
        download: 'clawd.svg',
      },
    ],
  },
]

export const totalAssets = groups.reduce((n, g) => n + g.items.length, 0)
