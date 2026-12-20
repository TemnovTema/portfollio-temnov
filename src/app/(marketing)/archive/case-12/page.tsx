import CaseStudy from '~~/archive/CaseStudy'

export const metadata = {
  title: 'Серия плакатов. Дзен',
  description: 'Типографическая и графическая серия плакатов для школы новых самураев «Дзен».',
}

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

const sections = POSTERS.map((poster, index) => ({
  id: 'series-' + (index + 1),
  label: poster.caption,
  images: [{src: poster.src, alt: poster.alt}],
}))

export default function ProjectPage() {
  return <CaseStudy slug="case-12" sections={sections}/>
}
