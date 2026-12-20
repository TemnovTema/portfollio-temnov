import CaseStudy from '~~/archive/CaseStudy'
import {readFile} from 'node:fs/promises'

export const metadata = {
  title: 'Токсичник',
  description: 'Интерактивная цифровая инсталляция о сетевой агрессии, объектности сообщения и материальности цифрового ритуала.',
}

async function readSections() {
  const source = await readFile('src/app/(marketing)/archive/case-6/content.mdx', 'utf8')
  return source.split(/^## /m).slice(1).map((section, index) => {
    const [label, ...body] = section.trim().split('\n')
    return {id: 'section-' + (index + 1), label, text: body.join('\n').trim()}
  })
}

export default async function ProjectPage() {
  return <CaseStudy slug="case-6" sections={await readSections()}/>
}
