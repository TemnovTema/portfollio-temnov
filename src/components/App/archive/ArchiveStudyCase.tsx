import {cn} from '@/lib/utils'

import Image from 'next/image'

import Container from '~/Global/Container'

type StudySection = {
  title: string
  text: string
}

type ArchiveStudyCaseProps = {
  title: string
  intro: string
  detailImage?: string
  detailAlt?: string
  detailWidth?: number
  detailHeight?: number
  detailClassName?: string
  tags: string[]
  sections: StudySection[]
  liveUrl: string
  children?: React.ReactNode
}

export default function ArchiveStudyCase({
  detailImage,
  detailAlt,
  detailWidth = 1440,
  detailHeight = 1080,
  detailClassName,
  sections,
  children,
}: ArchiveStudyCaseProps) {
  return (
    <Container as="main" variant="default" className="space-y-24 pb-32 pt-8 mob:space-y-14 mob:pb-20 mob:pt-4">



      <section className="grid grid-cols-2 gap-x-12 gap-y-12 mob:grid-cols-1 mob:gap-y-8">
        {sections.map((section) => (
          <article key={section.title} className="border-t border-black/14 pt-6">
            <h2 className="text-3xl font-medium leading-[1.05] tracking-[-0.035em] text-black/88 mob:text-2xl">{section.title}</h2>
            <p className="mt-4 max-w-[42ch] text-lg leading-[1.55] text-black/56 mob:text-base">{section.text}</p>
          </article>
        ))}
      </section>

      {children}

      {detailImage && (
        <figure className="overflow-hidden rounded-[28px] border border-black/10 bg-white/35 shadow-[0_24px_80px_rgba(35,35,32,0.08)] mob:rounded-2xl">
          <Image src={detailImage} alt={detailAlt ?? ''} width={detailWidth} height={detailHeight} className={cn('h-auto w-full', detailClassName)} />
        </figure>
      )}
    </Container>
  )
}
