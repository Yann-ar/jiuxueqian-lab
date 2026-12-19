import Link from 'next/link'
import { q, type Lang } from '@/lib/products'

const contact = 'mailto:yesiyang@outlook.com'

export function SiteHeader({ lang, path }: { lang: Lang; path: string }) {
  const other: Lang = lang === 'zh' ? 'en' : 'zh'
  return (
    <header className="site">
      <div className="shell masthead">
        <Link className="wordmark" href={`/${q(lang)}`} prefetch={false}>
          旧学前 Lab<span>Winter 2026 · Four quiet apps by Yann</span>
        </Link>
        <nav className="top" aria-label="Main">
          <Link href={`/${q(lang)}#apps`} prefetch={false}>{lang === 'zh' ? '应用' : 'Apps'}</Link>
          <Link href={`/${q(lang)}#about`} prefetch={false}>{lang === 'zh' ? '关于' : 'About'}</Link>
          <a href={contact}>{lang === 'zh' ? '联系' : 'Contact'}</a>
          <Link href={`${path}${q(other)}`} prefetch={false}>{other === 'zh' ? '中文' : 'EN'}</Link>
        </nav>
      </div>
    </header>
  )
}

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="site">
      <div className="shell foot">
        <span>© {new Date().getFullYear()} 旧学前 Lab · {lang === 'zh' ? '慢慢做，不着急。' : 'Made quietly, one app at a time.'}</span>
        <nav>
          <a href="https://bsky.app/profile/yannye.bsky.social">Bluesky</a>
          <a href="https://www.threads.net/@jiuxueqian">Threads</a>
          <a href={contact}>{lang === 'zh' ? '联系 Yann' : 'Contact Yann'}</a>
        </nav>
      </div>
    </footer>
  )
}
