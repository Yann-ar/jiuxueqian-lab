import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { SiteFooter, SiteHeader } from '@/components/site-chrome'
import { langOf, products, q, t } from '@/lib/products'

export const metadata: Metadata = {
  title: '旧学前 Lab — Four quiet apps by Yann',
  description: 'FlakeSnow, iLoveBook, Vellum and TuoTuo. Small, calm iOS apps by Yann.',
  alternates: { canonical: '/' },
}

export default async function Page({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const lang = langOf((await searchParams).lang)
  const snow = products[0]
  return (
    <>
      <SiteHeader lang={lang} path="/" />
      <main className="shell">
        <section className="hero">
          <div>
            <p className="label">{lang === 'zh' ? '本季 · FlakeSnow 雪落时' : 'This winter · FlakeSnow'}</p>
            <h1>{lang === 'zh' ? <>手机里<br />下雪了。</> : <>It snows on<br />my <em>phone.</em></>}</h1>
            <p className="lead">{snow.description[lang]}</p>
            <a className="btn" href={snow.store}>{t.download[lang]} ↓</a>
            <p className="price">{snow.platform} · {snow.price[lang]} · {lang === 'zh' ? '无订阅，无账号' : 'No subscription. No account.'}</p>
          </div>
          <figure>
            <Image src={snow.hero} alt={lang === 'zh' ? 'FlakeSnow 圣诞雪景海报' : 'FlakeSnow Christmas scenes poster'} width={snow.heroW} height={snow.heroH} priority />
            <figcaption>FlakeSnow — {lang === 'zh' ? '圣诞雪景，农历新年前免费领取' : 'Christmas scenes, free until Lunar New Year'}</figcaption>
          </figure>
        </section>

        <section className="index" id="apps">
          <h2>{lang === 'zh' ? '目录' : 'Index'}</h2>
          {products.map((p) => (
            <Link className="row" key={p.slug} href={`/${p.slug}${q(lang)}`} prefetch={false}>
              <span className="num">{p.num}</span>
              <span className="name">{p.name}</span>
              <span className="sum">{p.summary[lang]}</span>
              <span className="plat">{p.platform}</span>
              <span className="arrow">→</span>
            </Link>
          ))}
        </section>

        <section className="author" id="about">
          <p className="label">{lang === 'zh' ? '作者' : 'About'}</p>
          <p>{lang === 'zh'
            ? '我是 Yann。现成的工具用不顺手，就自己做一个。雪、书、笔记、句子——都是安静的小东西，慢慢做，不着急。'
            : "I'm Yann. When a tool doesn't fit, I build my own. Snow, books, notes, sentences — small, quiet things, made slowly."}</p>
        </section>
      </main>
      <SiteFooter lang={lang} />
    </>
  )
}
