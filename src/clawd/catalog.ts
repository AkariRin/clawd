export interface AssetItem {
  /** 相对 src/assets/clawd 的路径，同时作为加载 key */
  key: string
  title: string
  desc: string
  meta: string
  /** 下载时保存的文件名，用人类可读的写法而不是构建后的 hash */
  download: string
  kind?: 'image' | 'video'
  /** 本次更新新增的素材，首次访问时在卡片上显示 NEW 角标 */
  new?: boolean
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
  Climbing: ['背过身向上攀爬，中途回头张望', '192×168px · 12 帧 · 1.5s'],
  Cocoa: ['冬季限定：捧着热可可小口啜饮', '232×152px · 18 帧 · 4.7s'],
  Flipping: ['原地翻跟头，连翻带转', '200×216px · 13 帧 · 1.7s'],
  Frozen: ['被冻成冰块，再破冰而出', '384×192px · 29 帧 · 4.3s'],
  HoldUp: ['举起一只爪，接住掉下来的礼物', '192×168px · 15 帧 · 2.9s'],
  Hot: ['热得直冒汗，趴着喘气', '264×128px · 31 帧 · 7.7s'],
  IceSkating: ['滑冰：蹬冰滑行，身后溅起碎冰', '280×152px · 24 帧 · 3.7s'],
  Santa: ['换上圣诞老人装扮：戴上圣诞帽，闭眼微笑', '192×248px · 26 帧 · 3.8s'],
  Shades: ['戴上墨镜耍酷', '216×184px · 33 帧 · 4.8s'],
  Shivering: ['冷得瑟瑟发抖，缩成一团', '192×128px · 32 帧 · 3.7s'],
  Sleigh: ['驯鹿拉着雪橇，载着 Clawd 飞驰而过', '560×376px · 37 帧 · 3.7s'],
  Stretching: ['伸展身体，活动筋骨', '240×160px · 34 帧 · 6.4s'],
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

/**
 * 分组内按收录顺序从上往下排列：旧素材在上，新素材追加在末尾。
 * 页面渲染时会反转顺序（从下往上读），让最新收录的素材排在最前面。
 */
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
    hint: '窗口长时间没有输入后睡着、被唤醒时伸懒腰，以及打坐、喝热可可和静态姿态',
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
      questItem('Stretching'),
      questItem('Cocoa'),
    ],
  },
  {
    id: 'move',
    title: '移动',
    hint: '行走、奔跑、横着快走和跳跃，以及攀爬、滑冰、雪橇和桌宠被拎起与四套飞行装备',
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
      {
        key: 'clawd-resident-anims/Clawd-Hop.gif',
        title: 'Clawd-Hop',
        desc: '桌宠离目标较近时轻轻一跃：短跳落地扬起尘土',
        meta: '184×108px · 13 帧 · 1.8s',
        download: 'Clawd-Hop.gif',
      },
      {
        key: 'clawd-resident-anims/Clawd-Wingsuit.gif',
        title: 'Clawd-Wingsuit',
        desc: '桌宠被快速横向甩出时展开翼装：张开双臂滑翔着陆',
        meta: '200×124px · 27 帧 · 3.0s',
        download: 'Clawd-Wingsuit.gif',
      },
      {
        key: 'clawd-resident-anims/Clawd-Parachute.gif',
        title: 'Clawd-Parachute',
        desc: '桌宠从高处掉落时撑开降落伞：下坠开伞、飘落着陆',
        meta: '252×188px · 22 帧 · 3.0s',
        download: 'Clawd-Parachute.gif',
      },
      {
        key: 'clawd-resident-anims/Clawd-Jetpack.gif',
        title: 'Clawd-Jetpack',
        desc: '桌宠从远处被甩出时点火的喷气背包：推进、悬停再落地',
        meta: '420×172px · 27 帧 · 3.0s',
        download: 'Clawd-Jetpack.gif',
      },
      questItem('Sleigh'),
      questItem('IceSkating'),
      questItem('Climbing'),
      {
        key: 'clawd-resident-anims/Clawd-Carried.gif',
        title: 'Clawd-Carried',
        desc: '桌宠被抓住拎到半空：挣扎时瞪大眼睛、挥舞四肢，停稳后垂下晃腿',
        meta: '112×96px · 18 帧 · 3.2s',
        download: 'Clawd-Carried.gif',
        new: true,
      },
    ],
  },
  {
    id: 'greet',
    title: '见面与互动',
    hint: '挥手、探头、张望、转身、指向，到举手和戴墨镜耍酷，Clawd 主动搭理你的那一类动作',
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
      questItem('Shades'),
      questItem('HoldUp'),
    ],
  },
  {
    id: 'emotion',
    title: '情绪反应',
    hint: 'Quest 剧情里的表情：兴奋、捂脸、思考、灵光一现、失望、眩晕，以及冻僵、破冰和热到冒汗',
    items: [
      questItem('Excited'),
      questItem('Facepalm'),
      questItem('Thinking'),
      questItem('Lightbulb'),
      questItem('Disappointed'),
      questItem('Dizzy'),
      questItem('Shivering'),
      questItem('Hot'),
      questItem('Frozen'),
    ],
  },
  {
    id: 'dance',
    title: '舞蹈与庆祝',
    hint: '摇摆、呼啦圈、街舞、翻跟头、圣诞装扮，以及设置页和 Code 庆祝页里的表演',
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
      questItem('Santa'),
      questItem('Flipping'),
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
  {
    id: 'mark',
    title: '工作指示动效',
    hint: '工具调用行前面那颗会动的小标记，按当前动作切换，受阻时统一换成圆环',
    items: [
      {
        key: 'working-marks/Clawd-WorkingMark-Default.webp',
        title: 'WorkingMark-Default',
        desc: '默认待机：三点缓慢呼吸，还没落到具体动作时用它',
        meta: '48×48px · 70 帧 · 2.3s',
        download: 'Clawd-WorkingMark-Default.webp',
      },
      {
        key: 'working-marks/Clawd-WorkingMark-Think.webp',
        title: 'WorkingMark-Think',
        desc: '思考：三点绕圈，第 54 帧是可重入的循环接缝',
        meta: '48×48px · 141 帧 · 4.7s',
        download: 'Clawd-WorkingMark-Think.webp',
      },
      {
        key: 'working-marks/Clawd-WorkingMark-Search.webp',
        title: 'WorkingMark-Search',
        desc: '搜索：三点左右交替，用于联网检索与研究任务',
        meta: '48×48px · 50 帧 · 1.7s',
        download: 'Clawd-WorkingMark-Search.webp',
      },
      {
        key: 'working-marks/Clawd-WorkingMark-Read.webp',
        title: 'WorkingMark-Read',
        desc: '读取文件：三点散开再落回，入场节奏比另外几种更慢',
        meta: '48×48px · 100 帧 · 3.3s',
        download: 'Clawd-WorkingMark-Read.webp',
      },
      {
        key: 'working-marks/Clawd-WorkingMark-Code.webp',
        title: 'WorkingMark-Code',
        desc: '执行命令：四点网格跳动，对应 shell 里的调用',
        meta: '48×48px · 100 帧 · 3.3s',
        download: 'Clawd-WorkingMark-Code.webp',
      },
      {
        key: 'working-marks/Clawd-WorkingMark-Write.webp',
        title: 'WorkingMark-Write',
        desc: '写入文件：三点推成一道波浪往前赶',
        meta: '48×48px · 105 帧 · 3.5s',
        download: 'Clawd-WorkingMark-Write.webp',
      },
      {
        key: 'working-marks/Clawd-WorkingMark-Quill.webp',
        title: 'WorkingMark-Quill',
        desc: '书写：羽毛笔，内部状态名是 compose，也是全套里唯一的具象图形',
        meta: '48×48px · 90 帧 · 3.0s',
        download: 'Clawd-WorkingMark-Quill.webp',
      },
      {
        key: 'working-marks/Clawd-WorkingMark-Blocked.webp',
        title: 'WorkingMark-Blocked',
        desc: '受阻：空心圆环定格不动，等待授权或人工介入',
        meta: '48×48px · 62 帧 · 2.1s',
        download: 'Clawd-WorkingMark-Blocked.webp',
      },
      {
        key: 'working-marks/Clawd-WorkingMark-Grow.webp',
        title: 'WorkingMark-Grow',
        desc: '出现：一个点由大缩到小，标记首次挂到工具行时的入场',
        meta: '48×48px · 10 帧 · 0.3s',
        download: 'Clawd-WorkingMark-Grow.webp',
      },
    ],
  },
]

export const totalAssets = groups.reduce((n, g) => n + g.items.length, 0)
