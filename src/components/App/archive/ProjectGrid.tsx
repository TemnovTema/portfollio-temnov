import Image from 'next/image'
import Link from 'next/link'
import {ArrowUpRight} from 'lucide-react'
import {ITEMS} from '@/app/archive/storage'
import intros from './caseIntros.json'
import styles from './Archive.module.css'

const card = `${styles.project} relative block overflow-hidden rounded-card focus-visible:outline-2 focus-visible:outline-offset-2`

function Caption({title, subtitle}: {title?: string; subtitle?: string}) {
  return (
    <div className={`${styles.caption} ${styles.projectCaption}`}>
      <span>{title}<small>{subtitle}</small></span>
      <ArrowUpRight aria-hidden/>
    </div>
  )
}

export default function ProjectGrid({featured = false, items = ITEMS}: {featured?: boolean; items?: typeof ITEMS}) {
  const projects = featured
    ? ['case-16', 'case-2', 'case-1', 'case-3', 'case-4'].flatMap(slug => ITEMS.filter(item => item.slug === slug))
    : items
  const sizes = featured ? '(min-width:640px) 50vw, 100vw' : '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw'

  return (
    <section aria-label={featured ? 'Избранные проекты' : 'Архив проектов'} className={`grid gap-gutter grid-cols-1 ${featured ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
      {projects.map(item => {
        const festival = item.slug === 'case-16'
        const demo = featured && item.demo
        const tags = intros[item.slug as keyof typeof intros]?.tags
        return (
          <Link key={item.slug} href={item.link ?? `/archive/${item.slug}`}
            className={`${card} ${demo ? `col-span-full ${styles.demoCard}` : 'aspect-[3/4] bg-neutral-300'}`}>
            {demo ? (
              <video {...demo} autoPlay muted loop playsInline aria-hidden className="aspect-video w-full object-cover" />
            ) : item.preview ? (
              <video src={item.preview} poster={item.image} autoPlay muted loop playsInline aria-hidden
                className="absolute inset-0 size-full object-cover object-center" />
            ) : item.image && <Image src={item.image} alt="" fill sizes={sizes}
              className={`object-cover ${festival ? 'object-right' : ''}`} />}
            {item.video && <video src={item.video} preload="metadata" muted playsInline className="absolute inset-0 size-full object-cover" />}
            <Caption title={item.title} subtitle={demo ? tags?.slice(0, 3).join(' · ') : tags?.[0]} />
          </Link>
        )
      })}
    </section>
  )
}
