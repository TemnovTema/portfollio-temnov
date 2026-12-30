import Image from 'next/image'
import Link from 'next/link'
import {ArrowUpRight} from 'lucide-react'
import {ITEMS} from '@/app/archive/storage'
import intros from './caseIntros.json'
import styles from './Archive.module.css'

const card = `${styles.project} relative block aspect-[3/4] overflow-hidden rounded-card bg-neutral-300 focus-visible:outline-2 focus-visible:outline-offset-2`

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
    ? ['case-2', 'case-1', 'case-3', 'case-4'].flatMap(slug => ITEMS.filter(item => item.slug === slug))
    : items

  return (
    <section aria-label={featured ? 'Избранные проекты' : 'Архив проектов'} className={`grid gap-gutter grid-cols-1 ${featured ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
      {featured && (
        <a href="https://poliana-ten.vercel.app/#top" className={`${card} col-span-full sm:aspect-[3/2]`}>
          <Image src="/cases/it-polyana-gate.webp" alt="" fill sizes="100vw"
            className="object-cover object-right sm:object-[80%_center]" />
          <Caption title="Фестиваль «IT Поляна»" subtitle="Лендинг · Проморолик · Айдентика" />
        </a>
      )}
      {projects.map(item => (
        <Link key={item.slug} href={item.link ?? `/archive/${item.slug}`} className={card}>
          {item.image && <Image src={item.image} alt="" fill sizes={featured ? '(min-width:640px) 50vw, 100vw' : '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw'} className="object-cover" />}
          {item.video && <video src={item.video} preload="metadata" muted playsInline className="absolute inset-0 size-full object-cover" />}
          <Caption title={item.title} subtitle={intros[item.slug as keyof typeof intros]?.tags[0]} />
        </Link>
      ))}
    </section>
  )
}
