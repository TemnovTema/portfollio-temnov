export const metadata = {
  title: 'Серия плакатов. Дзен',
  description: 'Типографическая и графическая серия плакатов для школы новых самураев «Дзен».',
}

import Image from 'next/image'

import Container from '~/Global/Container'
import ScrollProgress from '~~/research/ScrollProgress'

const POSTERS = [
  {
    src: '/cases/dzen-posters/graphic-series.jpg',
    alt: 'Три плаката школы новых самураев Дзен с синей графикой на красном, белом и тёмном фоне',
    caption: 'Графическая серия',
  },
  {
    src: '/cases/dzen-posters/typographic-series.jpg',
    alt: 'Три типографических плаката школы Дзен',
    caption: 'Шрифтовая серия',
  },
  {
    src: '/cases/dzen-posters/graphic-series-2.jpg',
    alt: 'Три монохромных коллажных плаката школы новых самураев',
    caption: 'Коллажная серия',
  },
  {
    src: '/cases/dzen-posters/graphic-series-3.jpg',
    alt: 'Три афиши открытого киновечера по творчеству Акиры Куросавы',
    caption: 'Афиши киновечера',
  },
  {
    src: '/cases/dzen-posters/graphic-series-5.jpg',
    alt: 'Четыре плаката с японскими пейзажами в интерьере',
    caption: 'Плакаты в пространстве',
  },
] as const


export default function DzenPostersPage() {
  return (
    <>
      <ScrollProgress />

      <Container as="main" variant="default" className="space-y-20 pb-32 mob:space-y-12 mob:pb-20">

        <section className="space-y-16 mob:space-y-8" aria-label="Плакаты серии Дзен">
          {POSTERS.map((poster, index) => (
            <figure key={poster.src} className="space-y-3">
              <div className="overflow-hidden rounded-[28px] border border-black/12 bg-[#111] mob:rounded-2xl">
                <Image
                  src={poster.src}
                  alt={poster.alt}
                  width={2400}
                  height={1701}
                  priority={index === 0}
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="flex justify-between font-mono text-xs uppercase tracking-[0.12em] text-black/36">
                <span>{poster.caption}</span>
                <span>{String(index + 1).padStart(2, '0')} / {String(POSTERS.length).padStart(2, '0')}</span>
              </figcaption>
            </figure>
          ))}
        </section>
      </Container>
    </>
  )
}
