export const metadata = {
  title: 'Токсичник',
  description: 'Интерактивная цифровая инсталляция о сетевой агрессии, объектности сообщения и материальности цифрового ритуала.',
}

import path from 'path'
import fs from 'fs/promises'

import {MDXRemote} from 'next-mdx-remote/rsc'

import Container from '~/Global/Container'
import {MDX} from '~/UI/MDX'
import ScrollProgress from '~~/research/ScrollProgress'

async function getContent() {
  const filePath = path.join(process.cwd(), 'src/app/(marketing)/archive/case-6/content.mdx')
  return await fs.readFile(filePath, 'utf8')
}


export default async function CaseSixPage() {
  const content = await getContent()

  return (
    <>
      <ScrollProgress />

      <Container as="main" variant="default" className="space-y-4 pb-28 pt-8 lap:space-y-3 mob:pb-20 mob:pt-4">
            <article className="max-w-[60rem] text-black/64 [&_a]:!border-black/30 [&_a]:!text-black/60 [&_em]:!text-black/46 [&_h2]:!text-black/82 [&_h3]:!text-black/78 [&_h4]:!text-black/74 [&_h5]:!text-black/70 [&_strong]:!border-black/10 [&_strong]:!bg-white/45 [&_strong]:!text-black/72">
              <MDXRemote source={content} components={MDX} />
            </article>
      </Container>
    </>
  )
}
