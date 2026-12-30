'use client'

import {ArrowLeft, ArrowRight} from 'lucide-react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'

const PROJECTS = [
  {href: '/archive/case-16', title: 'Фестиваль «IT Поляна»'},
  {href: '/archive/case-15', title: 'Homo Artificialis'},
  {href: '/archive/case-1', title: 'KODO. Сообщество о вайбкодинге'},
  {href: '/archive/case-2', title: 'Темпо'},
  {href: '/archive/case-3', title: 'DZEN'},
  {href: '/archive/case-4', title: 'Портфолио как цифровой продукт'},
  {href: '/archive/case-6', title: 'Токсичник'},
  {href: '/archive/case-7', title: 'PT Mono'},
  {href: '/archive/case-8', title: 'Путь самурая'},
  {href: '/archive/case-9', title: 'Веб-плакат DZEN'},
  {href: '/archive/case-10', title: 'Интерактивная веб-новелла'},
  {href: '/archive/case-11', title: 'Слушай текст'},
  {href: '/archive/case-12', title: 'Серия плакатов. Дзен'},
  {href: '/archive/case-13', title: 'KODO. Брендинг'},
  {href: '/archive/case-14', title: 'Нейросетевое затмение'},
] as const

export default function ProjectNavigation() {
  const pathname = usePathname().replace(/\/$/, '')
  const currentIndex = PROJECTS.findIndex((project) => project.href === pathname)

  if (currentIndex === -1) return null

  const previous = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length]
  const next = PROJECTS[(currentIndex + 1) % PROJECTS.length]

  return (
    <section aria-label="Навигация между проектами">
        <nav className="grid grid-cols-1 gap-gutter sm:grid-cols-3" aria-label="Перейти к соседнему проекту">
          <Link
            href={previous.href}
            className="group flex min-h-24 min-w-0 items-center gap-4 rounded-card bg-[#efefec] px-5 py-4 text-black transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:col-span-2"
            aria-label={`Предыдущий проект: ${previous.title}`}
          >
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#d8d8d8]">
              <ArrowLeft className="size-6 transition-transform duration-300 group-hover:-translate-x-1" strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <div className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-black/42">Предыдущий проект</div>
              <div className="mt-1 truncate text-lg font-medium tracking-[-0.025em] mob:text-base">{previous.title}</div>
            </div>
          </Link>

          <Link
            href={next.href}
            className="group flex min-h-24 min-w-0 items-center justify-end gap-4 rounded-card bg-[#efefec] px-5 py-4 text-right text-black transition-colors duration-200 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label={`Следующий проект: ${next.title}`}
          >
            <div className="min-w-0">
              <div className="font-mono text-[0.64rem] uppercase tracking-[0.1em] text-black/42">Следующий проект</div>
              <div className="mt-1 truncate text-lg font-medium tracking-[-0.025em] mob:text-base">{next.title}</div>
            </div>
            <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#d8d8d8]">
              <ArrowRight className="size-6 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
            </span>
          </Link>
        </nav>
    </section>
  )
}
