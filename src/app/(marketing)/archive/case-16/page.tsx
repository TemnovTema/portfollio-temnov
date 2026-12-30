import Image from 'next/image'
import CaseStudy from '~~/archive/CaseStudy'

export const metadata = {
  title: 'Фестиваль «IT Поляна»',
  description: 'Айдентика, лендинг и проморолик для фестиваля технологий и музыки на берегу Оки.',
}

const posters = [
  ['ai', 'Лекция «Вайбкодинг вживую»'],
  ['prototype', 'Мастерская «Прототип за час»'],
  ['live', 'Концерт «Живой сет на закате»'],
]

const sections = [
  {
    id: 'identity',
    label: 'Айдентика',
    title: 'Один цветок, три афиши',
    text: 'У лекции, мастерской и концерта свой цвет фона. На каждой афише чёрно-белый коллаж соединяет две стороны фестиваля: рядом с монитором растут цветы, а за музыкантами встаёт жёлтое солнце. В углу — цветок из логотипа «Поляны».',
    content: (
      <div className="grid! grid-cols-3 items-center gap-gutter! bg-transparent! p-0!">
        {posters.map(([file, alt]) => (
          <Image key={file} src={`/cases/it-polyana-${file}.webp`} alt={alt}
            width={432} height={610} sizes="(max-width: 850px) 33vw, 22vw"
            className="h-auto w-full rounded-[clamp(10px,2vw,32px)]" />
        ))}
      </div>
    ),
  },
  {
    id: 'landing',
    label: 'Лендинг',
    title: 'С чего начать поездку',
    text: 'На первом экране — место, даты и кнопка «Смотреть программу». Дальше гость может прикинуть маршрут до Тарусы, найти кемпинг на карте, выбрать билет и свериться со списком вещей для поездки.',
    content: (
      <video controls playsInline preload="none" poster="/cases/it-polyana-landing.jpg"
        className="aspect-video w-full self-center bg-black! p-0!" aria-label="Демонстрация лендинга «IT Поляна»">
        <source src="/cases/it-polyana-landing.mp4" type="video/mp4"/>
        <a href="/cases/it-polyana-landing.mp4">Открыть видео о лендинге</a>
      </video>
    ),
  },
  {
    id: 'schedule',
    label: 'Программа',
    title: '«Моя поляна»',
    text: 'В расписании цветок из логотипа становится кнопкой. Нажимаешь на него рядом с событием — и оно попадает в личную программу. Счётчик рядом с «Моей поляной» показывает, сколько встреч уже выбрано.',
    content: <Image src="/cases/it-polyana-schedule.jpg" alt="Расписание первого дня с цветками для добавления событий в личную программу"
      width={1440} height={900} sizes="(max-width: 850px) 100vw, 67vw" className="h-auto w-full self-center p-0!" />,
  },
  {
    id: 'promo',
    label: 'Проморолик',
    title: 'Как это было',
    text: 'Каким будет фестиваль, если приехать на него впервые? В ролике «Поляна» показана глазами гостей. Для концепта я выбрал формат воспоминания о прошлом лете.',
    content: (
      <video controls playsInline preload="none" poster="/cases/it-polyana-promo.webp"
        className="aspect-video w-full self-center bg-black! p-0!" aria-label="Проморолик фестиваля «IT Поляна»">
        <source src="https://poliana-ten.vercel.app/assets/oka-2026-720.mp4" media="(max-width: 900px)" type="video/mp4"/>
        <source src="https://poliana-ten.vercel.app/assets/oka-2026.mp4" type="video/mp4"/>
      </video>
    ),
  },
]

export default function FestivalPage() {
  return <CaseStudy slug="case-16" sections={sections}/>
}
