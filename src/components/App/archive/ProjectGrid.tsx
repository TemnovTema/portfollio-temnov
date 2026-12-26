import Image from 'next/image'
import Link from 'next/link'
import {ArrowUpRight} from 'lucide-react'
import {ITEMS} from '@/app/archive/storage'

export default function ProjectGrid({featured = false, items = ITEMS}: {featured?: boolean; items?: typeof ITEMS}) {
  const projects = featured
    ? ['case-2', 'case-1', 'case-3', 'case-4'].flatMap(slug => ITEMS.filter(item => item.slug === slug))
    : items

  return (
    <section aria-label={featured ? 'Избранные проекты' : 'Архив проектов'} className={`grid gap-[10px] grid-cols-1 ${featured ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
      {projects.map(item => (
        <Link key={item.slug} href={item.link ?? `/archive/${item.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-[10px] bg-neutral-300 text-black focus-visible:outline-2 focus-visible:outline-offset-2">
          {item.image && <Image src={item.image} alt="" fill sizes={featured ? '(min-width:640px) 50vw, 100vw' : '(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw'} className="object-cover" />}
          {item.video && <video src={item.video} preload="metadata" muted playsInline className="absolute inset-0 size-full object-cover" />}
          <div className="absolute inset-x-[10px] top-[10px] flex items-start justify-between gap-2 font-mono text-xs">
            <span className="rounded-full bg-white/70 px-3 py-2 backdrop-blur-md">{item.title}</span>
            <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full bg-[#191918] text-white ring-4 ring-white/50"><ArrowUpRight className="transition-transform group-hover:rotate-45" /></span>
          </div>
        </Link>
      ))}
    </section>
  )
}
