import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteFooter, SiteHeader } from '@/components/site-chrome'
import { langOf, products, q, t } from '@/lib/products'

type Props = { params: Promise<{ product: string }>; searchParams: Promise<{ lang?: string }> }
export const dynamicParams = false
export function generateStaticParams() { return products.map(({ slug }) => ({ product: slug })) }

async function getProduct(params: Props['params']) {
  const { product: slug } = await params
  const product = products.find((e) => e.slug === slug)
  if (!product) notFound()
  return product
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProduct(params)
  return {
    title: `${p.name} · ${p.category.en}`,
    description: p.description.en,
    alternates: { canonical: `/${p.slug}` },
    openGraph: { title: `${p.name} — ${p.hook.en}`, description: p.description.en, images: p.hero.startsWith('data:') ? [] : [{ url: p.hero }] },
  }
}

export default async function ProductPage({ params, searchParams }: Props) {
  const p = await getProduct(params)
  const lang = langOf((await searchParams).lang)
  return (
    <>
      <SiteHeader lang={lang} path={`/${p.slug}`} />
      <main className="shell">
        <Link className="crumb" href={`/${q(lang)}#apps`} prefetch={false}>{t.all[lang]}</Link>
        <section className="hero">
          <div>
            <p className="label">{p.num} · {p.name} — {p.category[lang]}</p>
            <h1>{p.hook[lang]}</h1>
            <p className="lead">{p.description[lang]}</p>
            <a className="btn" href={p.store}>{t.download[lang]} ↓</a>
            <p className="price">{p.platform} · {p.price[lang]}</p>
          </div>
          <figure>
            <Image src={p.hero} alt={`${p.name}`} width={p.heroW} height={p.heroH} priority />
            <figcaption>{p.name} — {p.platform}</figcaption>
          </figure>
        </section>

        <section className="features">
          {p.shots.map((s, i) => (
            <div className={`feature${s.wide ? ' wide' : ''}`} key={s.src + i}>
              <div>
                <p className="label">{String(i + 1).padStart(2, '0')}</p>
                <h3>{s.title[lang]}</h3>
                <p>{s.body[lang]}</p>
              </div>
              <Image src={s.src} alt={s.alt[lang]} width={s.w} height={s.h} />
            </div>
          ))}
        </section>

        <section className="specs">
          <p className="label">{t.specs[lang]}</p>
          <dl>
            <div><dt>{t.version[lang]}</dt><dd>{p.version}</dd></div>
            <div><dt>{t.platform[lang]}</dt><dd>{p.platform}</dd></div>
            <div><dt>{t.price[lang]}</dt><dd>{p.price[lang]}</dd></div>
          </dl>
        </section>

        <div className="links">
          {p.support && <a href={p.support}>{t.support[lang]}</a>}
          <a href={p.privacy}>{t.privacy[lang]}</a>
          {p.terms && <a href={p.terms}>{t.terms[lang]}</a>}
        </div>

        <section className="index">
          <h2>{t.other[lang]}</h2>
          {products.filter((e) => e.slug !== p.slug).map((e) => (
            <Link className="row" key={e.slug} href={`/${e.slug}${q(lang)}`} prefetch={false}>
              <span className="num">{e.num}</span>
              <span className="name">{e.name}</span>
              <span className="sum">{e.summary[lang]}</span>
              <span className="plat">{e.platform}</span>
              <span className="arrow">→</span>
            </Link>
          ))}
        </section>
      </main>
      <a className="sticky-dl" href={p.store}>{t.download[lang]}</a>
      <SiteFooter lang={lang} />
    </>
  )
}
