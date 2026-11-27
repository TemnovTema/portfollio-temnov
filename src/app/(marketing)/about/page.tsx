export const metadata = {
  title: 'Обо мне',
  description: 'О подходе, процессе и типе продуктовых задач, с которыми я работаю.',
}

import path from 'path'
import fs from 'fs/promises'

import Image from 'next/image'
import {MDXRemote} from 'next-mdx-remote/rsc'

const card = 'rounded-[10px] bg-[#efefec] p-[clamp(20px,3vw,48px)]'

export default async function AboutPage() {
  const content = await fs.readFile(path.join(process.cwd(), 'src/app/(marketing)/about/content.mdx'), 'utf8')
  const sections = content.trim().split(/\n(?=## )/)

  return (
    <main className="bg-[#d8d8d8] px-[20px] pb-[20px] text-black">
      <div aria-hidden="true" className="mb-[20px] min-h-[calc(100svh-52px)] rounded-[10px] bg-[#dd2024]" />
      <div className="grid gap-[10px] md:grid-cols-3">
        <section className={card + ' flex flex-col justify-between gap-10 md:col-span-2'}>
          <h1 className="text-[clamp(36px,6vw,96px)] font-semibold leading-none tracking-tighter">Артём Темнов</h1>
          <p className="max-w-[44ch] text-xl">Проектирую цифровые продукты. Помогаю командам упрощать сложные сценарии и выстраивать логику интерфейса.</p>
        </section>
        <figure className="relative aspect-[4/5] overflow-hidden rounded-[10px]">
          <Image src="/about/artem-studio-front-v5.png" alt="Студийный портрет Артёма Темнова" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover object-top" />
        </figure>
        {sections.map((section, index) => (
          <section key={section.split('\n')[0]} className={card + (index === 1 || index === 2 ? ' md:col-span-2' : '') + ' space-y-4 [&_h2]:text-3xl [&_h2]:font-medium [&_h3]:font-medium [&_ul]:list-disc [&_ul]:pl-5 [&_p]:max-w-[60ch]'}>
            <MDXRemote source={section} />
          </section>
        ))}
        <nav aria-label="Контакты" className="flex flex-wrap items-center justify-center gap-6 rounded-[10px] bg-[#4116e9] p-6 font-mono text-sm text-white md:col-span-3">
          <a href="https://t.me/absolutnoretro">Telegram ↗</a>
          <a href="mailto:treywas2001@gmail.com">Написать на почту ↗</a>
        </nav>
      </div>
    </main>
  )
}
