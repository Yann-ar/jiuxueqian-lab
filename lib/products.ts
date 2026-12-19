import { poster as snowPoster, scene as snowScene, scenes as snowScenes, sounds as snowSounds } from './flakesnow-images'

export type Lang = 'en' | 'zh'
export type L = Record<Lang, string>
export type Shot = { src: string; w: number; h: number; wide?: boolean; title: L; body: L; alt: L }
export type Product = {
  slug: string; name: string; num: string; hero: string; heroW: number; heroH: number
  category: L; platform: string; hook: L; summary: L; description: L; price: L; version: string
  store: string; support?: string; privacy: string; terms?: string; shots: Shot[]
}
const phone = (src: string, title: L, body: L, alt: L): Shot => ({ src, w: 640, h: 1387, title, body, alt })
const wide = (src: string, title: L, body: L, alt: L): Shot => ({ src, w: 1270, h: 760, wide: true, title, body, alt })

export const products: Product[] = [
  {
    slug: 'flakesnow', name: 'FlakeSnow', num: '01',
    hero: snowPoster, heroW: 760, heroH: 1013,
    category: { en: 'Snow-scene focus timer', zh: '雪景专注计时' }, platform: 'iPhone',
    hook: { en: 'It snows on my phone.', zh: '手机里下雪了。' },
    summary: { en: 'A focus timer where snow piles up while you read.', zh: '专注的时候，窗外慢慢积雪。' },
    description: {
      en: 'My city does not snow in winter, so I put snow on my phone. Pick a scene, set a timer, and read or work while it falls. Tap the window, brush the snowflakes, dim the lamplight — the scene answers.',
      zh: '我住的城市冬天不下雪，就把雪放进了手机。选一个雪景，定好时间，读书或工作时雪慢慢落。窗户、雪花、灯光都能点一点，雪景会回应你。',
    },
    price: { en: 'Free · Lifetime Pro $1.99, one-time', zh: '免费 · 终身 Pro $1.99，一次买断' },
    version: '1.0.2',
    store: 'https://apps.apple.com/app/flakesnow-cozy-focus-timer/id6842769592',
    privacy: 'https://yann-ar.github.io/snow-privacy-support/privacy/',
    shots: [
      wide(snowScene, { en: 'Nine snow scenes', zh: '九个雪景' }, { en: 'Christmas Corner and Moonlit Lake Town are new, free to claim before Lunar New Year 2027.', zh: '圣诞街角和雪夜湖镇是新场景，2027 农历新年前免费领取。' }, { en: 'A FlakeSnow snow scene', zh: 'FlakeSnow 雪景' }),
      wide(snowScenes, { en: 'Touch the scene', zh: '雪景可以点' }, { en: 'Windows, snowflakes and lamplight respond when you tap them, any time.', zh: '窗户、雪花、灯光随时都能点一点。' }, { en: 'FlakeSnow scene picker', zh: 'FlakeSnow 场景选择' }),
      wide(snowSounds, { en: 'Quiet sounds, mixed by you', zh: '自己混一点声音' }, { en: 'Three ambient sounds per scene to mix. No subscription. No account.', zh: '每个场景三种环境音，自己混。没有订阅，也不用注册账号。' }, { en: 'FlakeSnow sound mixing', zh: 'FlakeSnow 声音混合' }),
    ],
  },
  {
    slug: 'ilovebook', name: 'iLoveBook', num: '02',
    hero: '/apps/ilovebook-shelf.webp', heroW: 640, heroH: 1315,
    category: { en: 'Book tracker & bookshelf', zh: '藏书管理与阅读记录' }, platform: 'iPhone · iPad',
    hook: { en: 'Three libraries, one shelf.', zh: '三个阅读 app，一面书架。' },
    summary: { en: 'WeChat Reading, Kindle and Goodreads, in one place.', zh: '微信读书、Kindle、Goodreads，收在一处。' },
    description: {
      en: 'The three reading apps I use — WeChat Reading, Kindle, Goodreads — all sync with iLoveBook now. Highlights and reading records come back to one shelf you can arrange yourself.',
      zh: '我经常用的三个阅读 app，微信读书、Kindle、Goodreads，现在都能和 iLoveBook 同步了。划线和阅读记录，都可以在 iLoveBook 里回顾，书架自己摆。',
    },
    price: { en: 'Free · Pro $4.99 lifetime', zh: '免费 · Pro $4.99 终身' },
    version: '1.0.4',
    store: 'https://apps.apple.com/app/id6823855677',
    support: 'mailto:yesiyang@outlook.com?subject=iLoveBook%20Support',
    privacy: 'https://yann-ar.github.io/ilovebook-privacy-support/privacy/',
    terms: 'https://yann-ar.github.io/ilovebook-privacy-support/terms/',
    shots: [
      phone('/apps/ilovebook-shelf.webp', { en: 'Shelve', zh: '摆书架' }, { en: 'Arrange the books you are reading, and the ones you want to return to.', zh: '把正在读的、想再翻开的书，摆成自己的样子。' }, { en: 'iLoveBook bookshelf', zh: 'iLoveBook 书架' }),
      phone('/apps/ilovebook-timer.webp', { en: 'Time', zh: '计时' }, { en: 'Open a book, start the timer, note the page when you stop.', zh: '打开一本书开始计时，读完记下页码和想法。' }, { en: 'iLoveBook reading timer', zh: 'iLoveBook 阅读计时' }),
      phone('/apps/ilovebook-library.webp', { en: 'Review', zh: '回顾' }, { en: 'Your highlights, back in one place. Search or scan an ISBN to add a book.', zh: '划线都回到一处。搜书名或扫 ISBN 就能加书。' }, { en: 'iLoveBook library', zh: 'iLoveBook 书库' }),
    ],
  },
  {
    slug: 'vellum', name: 'Vellum', num: '03',
    hero: '/apps/vellum-topics.webp', heroW: 640, heroH: 1387,
    category: { en: 'Topic notes & ideas', zh: '主题笔记' }, platform: 'iPhone · iPad',
    hook: { en: 'A place for ideas.', zh: '给想法一个地方。' },
    summary: { en: 'Notes grouped by topic, not by date.', zh: '按主题收笔记，不按日期。' },
    description: {
      en: 'Jot a thought down, then file it under its topic when you have a moment. Markdown, tags, search, iCloud sync, and Notion export in Pro.',
      zh: '随手记下一个念头，等有空再把相关的笔记放回同一个主题。用 Markdown 写作、用标签整理，也能随时搜索和导出。',
    },
    price: { en: 'Free · Pro $2.99 one-time', zh: '免费 · Pro $2.99，一次买断' },
    version: '1.3.2',
    store: 'https://apps.apple.com/app/id6799964763',
    support: 'https://yann-ar.github.io/vellum-privacy-support/support/',
    privacy: 'https://yann-ar.github.io/vellum-privacy-support/privacy/',
    shots: [
      phone('/apps/vellum-topics.webp', { en: 'Topics, not dates', zh: '按主题放' }, { en: 'Make a topic for what you keep thinking about; fragments gather there.', zh: '给长期关注的事建一个主题，把随手记下的片段慢慢收进来。' }, { en: 'Vellum topic list', zh: 'Vellum 主题列表' }),
      phone('/apps/vellum-editor.webp', { en: 'Write first', zh: '先写下来' }, { en: 'Short notes or long pieces, with Markdown when you need structure.', zh: '短记或长文都可以，需要时用 Markdown 加结构。' }, { en: 'Vellum editor', zh: 'Vellum 编辑器' }),
      phone('/apps/vellum-capture.webp', { en: 'Find it again', zh: '找得回来' }, { en: 'Titles, tags and search. Saved notes open in reading view.', zh: '标题、标签、搜索。保存好的笔记打开先是阅读视图。' }, { en: 'Vellum note', zh: 'Vellum 笔记' }),
    ],
  },
  {
    slug: 'tuotuo', name: 'TuoTuo', num: '04',
    hero: '/apps/tuotuo-practice.webp', heroW: 640, heroH: 1387,
    category: { en: 'English speaking practice', zh: '英语口语练习' }, platform: 'iPhone · iPad',
    hook: { en: 'One sentence at a time.', zh: '一句一句练口语。' },
    summary: { en: 'From reading a sentence to saying it out loud.', zh: '从看得懂，到说得出口。' },
    description: {
      en: 'A few minutes, one sentence: understand it, shadow it, then the English fades until only the Chinese prompt is left and you say the whole thing yourself.',
      zh: '每次用几分钟练一句英文：先理解、再跟读，逐步藏起提示，最后只看中文开口。每天练几句新的，也回顾到期的旧句。',
    },
    price: { en: 'Free · Lifetime $0.99', zh: '免费 · 终身 $0.99' },
    version: '1.0.5',
    store: 'https://apps.apple.com/app/id6813765298',
    support: 'https://yann-ar.github.io/tuotuo-privacy-support/support/',
    privacy: 'https://yann-ar.github.io/tuotuo-privacy-support/privacy/',
    terms: 'https://yann-ar.github.io/tuotuo-privacy-support/terms/',
    shots: [
      phone('/apps/tuotuo-today.webp', { en: 'Today', zh: '今日' }, { en: 'New sentences and due reviews, together. Open it and you know what to practise.', zh: '新句和到期复习放在一起，打开就知道要练什么。' }, { en: 'TuoTuo today screen', zh: 'TuoTuo 今日练习' }),
      phone('/apps/tuotuo-practice.webp', { en: 'Say the whole sentence', zh: '自己说完整句' }, { en: 'Hints fade step by step, until only the Chinese prompt remains.', zh: '英文提示逐步减少，最后只看中文把句子说出来。' }, { en: 'TuoTuo practice screen', zh: 'TuoTuo 练习画面' }),
      phone('/apps/tuotuo-library.webp', { en: 'By scene', zh: '按场景' }, { en: 'First meetings, daily talk, work — pick the sentences you actually want to use.', zh: '初次见面、日常交流、工作沟通，挑自己想练的话。' }, { en: 'TuoTuo sentence library', zh: 'TuoTuo 句子库' }),
    ],
  },
]

export const t = {
  download: { en: 'Download on the App Store', zh: 'App Store 下载' },
  support: { en: 'Support', zh: '获取支持' },
  privacy: { en: 'Privacy', zh: '隐私政策' },
  terms: { en: 'Terms', zh: '使用条款' },
  all: { en: '← All apps', zh: '← 全部应用' },
  other: { en: 'The other three', zh: '另外三款' },
  specs: { en: 'Details', zh: '规格' },
  version: { en: 'Version', zh: '版本' },
  platform: { en: 'Platform', zh: '平台' },
  price: { en: 'Price', zh: '价格' },
} satisfies Record<string, L>

export const langOf = (v?: string): Lang => (v === 'zh' ? 'zh' : 'en')
export const q = (lang: Lang) => (lang === 'zh' ? '?lang=zh' : '')
