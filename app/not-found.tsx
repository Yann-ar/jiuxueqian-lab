import Link from 'next/link'
import { SiteFooter, SiteHeader } from '@/components/site-chrome'

export default function NotFound() {
  return (
    <>
      <SiteHeader lang="en" path="/" />
      <main className="shell hero">
        <div>
          <p className="label">404</p>
          <h1>Nothing here.</h1>
          <p className="lead">这一页不存在。回首页看看四款 app 吧。</p>
          <Link className="btn" href="/" prefetch={false}>← Index</Link>
        </div>
      </main>
      <SiteFooter lang="en" />
    </>
  )
}
