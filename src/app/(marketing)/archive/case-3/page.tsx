export const metadata = {
  title: 'DZEN: интернет-магазин уличной одежды',
  description: 'Продуктовый кейс интернет-магазина DZEN: арт-дирекшн, каталог, карточка товара и путь к покупке.',
}

import Image from 'next/image'

import {cn} from '@/lib/utils'
import Container from '~/Global/Container'
import ScrollProgress from '~~/research/ScrollProgress'

const PIPELINE = [
  {title: 'Задать атмосферу', text: 'Сформировал арт-дирекшн цифровой витрины.', color: 'bg-[#526cf6]'},
  {title: 'Развести сценарии', text: 'Отделил эмоциональное знакомство от рабочего выбора.', color: 'bg-[#d6d9e0]'},
  {title: 'Собрать магазин', text: 'Спроектировал главную, каталог, товар и корзину.', color: 'bg-[#526cf6]'},
  {title: 'Удержать систему', text: 'Сохранил один визуальный язык на всём пути.', color: 'bg-[#f0f0ec]'},
]

function Visual({src, alt, className, imageClassName}: {src: string; alt: string; className?: string; imageClassName?: string}) {
  return (
    <figure className={cn('group relative overflow-hidden rounded-[28px] bg-[#111] mob:rounded-2xl', className)}>
      <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 90vw" className={cn('object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]', imageClassName)} />
    </figure>
  )
}

function Label({children, dark = false}: {children: React.ReactNode; dark?: boolean}) {
  return <p className={cn('font-mono text-xs uppercase tracking-[0.14em]', dark ? 'text-black/55' : 'text-black/46')}>{children}</p>
}

export default function DzenCasePage() {
  return (
    <>
      <ScrollProgress />
      <main className="overflow-hidden">
        <Container variant="default">


          <section className="grid gap-12 py-36 lg:grid-cols-2 lg:items-end mob:py-20">
            <Label>Задача</Label>
            <div>
              <h2 className="max-w-[13ch] text-[clamp(3.4rem,7vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.06em] text-black/85 mob:text-[3.1rem]">
                Сохранить характер бренда и не усложнить покупку
              </h2>
              <p className="mt-9 max-w-[38ch] text-xl leading-[1.5] text-black/58 mob:text-lg">
                Пользователь должен почувствовать эстетику DZEN, перейти в каталог, выбрать размер и добавить товар в корзину.
              </p>
            </div>
          </section>
        </Container>

        <section className="bg-[#526cf6] py-24 text-[#080808] mob:py-14">
          <Container variant="default">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-end">
              <div>
                <Label dark>Контекст</Label>
                <h2 className="mt-7 max-w-[10ch] text-[clamp(4rem,8vw,8rem)] font-semibold leading-[0.84] tracking-[-0.07em]">Магазин должен быть и образом, и инструментом</h2>
              </div>
              <p className="max-w-[34ch] text-xl leading-[1.45] text-black/70 mob:text-lg">
                Слишком нейтральный интерфейс стирает бренд. Слишком экспрессивный мешает сравнивать вещи и принимать решение.
              </p>
            </div>
          </Container>
        </section>

        <Container variant="default">
          <section className="grid gap-16 py-36 lg:grid-cols-2 mob:py-20">
            <div>
              <Label>Пайплайн</Label>
              <p className="mt-7 max-w-[30ch] text-xl leading-[1.5] text-black/58">От визуального характера коллекции до полного сценария покупки.</p>
            </div>
            <div className="grid gap-14">
              {PIPELINE.map((item) => (
                <article key={item.title} className="grid gap-7 sm:grid-cols-2 sm:items-center">
                  <div className="grid h-24 grid-cols-4 grid-rows-3 gap-1.5" aria-hidden="true">
                    <span className={cn(item.color, 'col-span-3')} />
                    <span className={cn(item.color, 'col-start-2 col-span-2')} />
                    <span className={cn(item.color, 'col-span-1')} />
                  </div>
                  <div>
                    <h2 className="text-[clamp(2.25rem,4vw,4.5rem)] leading-[0.95] tracking-[-0.05em] text-black/85">{item.title}</h2>
                    <p className="mt-4 max-w-[36ch] text-lg leading-[1.5] text-black/46">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </Container>

        <section className="bg-[#d6d9e0] py-24 text-[#080808] mob:py-14">
          <Container variant="default">
            <Label dark>Структура сценария</Label>
            <h2 className="mt-7 max-w-[13ch] text-[clamp(4rem,8vw,8rem)] font-semibold leading-[0.85] tracking-[-0.07em]">Увидеть. Сравнить. Выбрать. Купить.</h2>
            <div className="mt-16 grid gap-8 text-[clamp(1.8rem,3.5vw,3.75rem)] leading-[1.05] tracking-[-0.04em] sm:grid-cols-2">
              <p>Редакционная главная знакомит с коллекцией.</p>
              <p>Каталог превращает атмосферу в понятный выбор.</p>
              <p>Карточка собирает размер, цену и действие.</p>
              <p>Корзина завершает спокойный путь к покупке.</p>
            </div>
          </Container>
        </section>

        <Container variant="default">
          <section className="py-36 mob:py-20">
            <Label>Каталог</Label>
            <h2 className="mt-7 max-w-[12ch] text-[clamp(3.5rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.06em] text-black/85">Фотография работает как навигация</h2>
            <Visual src="/cases/dzen/catalog.png" alt="Каталог одежды DZEN" className="mt-12 aspect-[1.44/1]" />
          </section>

          <section className="pb-36 mob:pb-20">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
              <div>
                <Label>Карточка товара</Label>
                <h2 className="mt-6 text-[clamp(3.5rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.06em] text-black/85">Решение собирается на одном экране</h2>
                <p className="mt-8 max-w-[34ch] text-xl leading-[1.5] text-black/58 mob:text-lg">Галерея, цена, размер, количество и добавление в корзину находятся рядом.</p>
              </div>
              <Visual src="/cases/dzen/product.png" alt="Карточка товара DZEN" className="aspect-[1.44/1]" />
            </div>
          </section>
        </Container>

        <section className="bg-[#526cf6] py-24 text-[#080808] mob:py-14">
          <Container variant="default">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <Visual src="/cases/dzen/about.png" alt="Страница о бренде DZEN" className="aspect-[1.44/1]" />
              <div>
                <Label dark>Арт-дирекшн</Label>
                <h2 className="mt-6 text-[clamp(3.5rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.06em]">Город шумит. Форма остаётся.</h2>
                <p className="mt-8 max-w-[33ch] text-xl leading-[1.5] text-black/70 mob:text-lg">Холодный синий, крупная типографика и предметная съёмка удерживают единый характер бренда.</p>
              </div>
            </div>
          </Container>
        </section>

        <Container variant="default">
          <section className="grid gap-14 py-36 lg:grid-cols-2 mob:py-20">
            <div>
              <Label>Статус</Label>
              <h2 className="mt-6 max-w-[11ch] text-[clamp(3.25rem,6vw,6rem)] font-medium leading-[0.92] tracking-[-0.055em] text-black/85">Интерактивный веб-прототип</h2>
            </div>
            <p className="self-end max-w-[39ch] text-xl leading-[1.5] text-black/58 mob:text-lg">Главная, каталог, карточка товара и основной путь покупки реализованы. Следующий этап: проверка конверсии между витриной и каталогом.</p>
          </section>
        </Container>

        <section className="bg-[#e8e8e3] py-24 text-[#080808] mob:py-14">
          <Container variant="default">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-end">
              <Label dark>Следующий вопрос</Label>
              <h2 className="max-w-[15ch] text-[clamp(3rem,6vw,6rem)] font-semibold leading-[0.9] tracking-[-0.06em]">Где атмосфера помогает выбору, а где начинает ему мешать?</h2>
            </div>
          </Container>
        </section>
      </main>
    </>
  )
}
