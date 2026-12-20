import CaseStudy from '~~/archive/CaseStudy'

export const metadata = {
  title: 'Слушай текст — учебный проект',
  description: 'Фрагмент учебного проекта музыкального приложения «Слушай текст», созданного для поступления в университет.',
}

const sections = [{
  id: 'fragment',
  label: 'Фрагмент приложения',
  text: 'С этим проектом я поступил в университет. Это одна из моих первых попыток связать интерфейс, музыку и обучение в одном сценарии. В архиве сохранён фрагмент работы.',
  images: [{src: '/cases/listen-text/listen-text.png', alt: 'Интерфейс музыкального приложения «Слушай текст»'}],
}]

export default function ProjectPage() {
  return <CaseStudy slug="case-11" sections={sections}/>
}
