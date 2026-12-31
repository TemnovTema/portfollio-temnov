import Image from 'next/image'
import CaseStudy from '~~/archive/CaseStudy'

export const metadata = {
  title: 'Сделано за первый курс',
  description: 'Веб-проекты, плакаты и пространство школы «Дзен». Первый курс Школы дизайна НИУ ВШЭ, 2024–2025.',
}

const sections = [
  {
    id: 'pt-mono',
    label: 'PT Mono',
    title: 'Одна клетка на каждый знак',
    text: 'У моноширинного шрифта узкая i и широкая m занимают одинаковое место в строке. Я взял это правило за основу сайта о PT Mono. Разложил буквы по ячейкам, а рядом показал, как тот же шрифт выглядит в коде и таблицах.',
    content: <Image src="/cases/vibecode/pt-mono.png" alt="Сайт о PT Mono с образцами букв и таблицей знаков"
      width={1440} height={1080} sizes="(max-width: 850px) 100vw, 67vw" className="h-auto w-full self-center p-0!" />,
  },
  {
    id: 'web-posters',
    label: 'Веб-плакаты',
    title: 'Плакат отвечает на жест',
    text: 'В «Пути самурая» зритель проходит три этапа: действие, дыхание и след. В плакате ко дню открытых дверей школы «Дзен» я оставил один жест: проводишь курсором по завесе из знаков, и за ней открывается здание школы.',
    images: [
      {src: '/cases/vibecode/samurai.png', alt: 'Стартовый экран «Пути самурая»', caption: 'Путь самурая'},
      {src: '/cases/vibecode/web-poster.png', alt: 'Завеса из знаков перед фасадом школы', caption: 'DZEN / Open Door Day'},
    ],
  },
  {
    id: 'dzen',
    label: 'Серия плакатов',
    title: 'Три позы самурая',
    text: 'Для печатной серии я собрал фигуры из синих полос. На одном плакате самурай замахивается мечом, на другом замирает. По тем же линиям идёт надпись «Школа новых самураев»: чтобы прочитать её, взгляд повторяет движение фигуры.',
    content: <Image src="/cases/dzen-posters/graphic-series.jpg" alt="Красный, белый и тёмно-синий плакаты школы «Дзен»"
      width={2400} height={1700} sizes="(max-width: 850px) 100vw, 67vw" className="h-auto w-full self-center p-0!" />,
  },
  {
    id: 'space',
    label: 'Пространство в Blender',
    title: 'Где живут ученики и наставники',
    text: 'Для книги о школе я смоделировал в Blender четыре здания по числу стихий. На развороте о покоях учеников белый фасад продолжается в отражениях воды. Дом наставников стоит на зелёном склоне, а за краями страниц видны облака.',
    images: [
      {src: '/cases/first-year/water.jpg', alt: 'Разворот о покоях учеников на фоне ряби на воде', caption: 'Покои учеников'},
      {src: '/cases/first-year/air.jpg', alt: 'Разворот о доме наставников над облаками', caption: 'Дом наставников'},
    ],
  },
]

export default function FirstYearPage() {
  return <CaseStudy slug="case-17" sections={sections} />
}
