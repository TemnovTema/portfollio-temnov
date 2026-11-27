export const metadata = {
  title: 'Слушай текст — учебный проект',
  description: 'Фрагмент учебного проекта музыкального приложения «Слушай текст», созданного для поступления в университет.',
}


import Container from '~/Global/Container'
import ScrollProgress from '~~/research/ScrollProgress'


export default function ListenTextCasePage() {
  return (
    <>
      <ScrollProgress />

      <Container as="main" variant="default" className="space-y-20 pb-32 mob:space-y-12 mob:pb-20">


        <section className="grid grid-cols-2 gap-16 border-t border-black/12 pt-10 max-[900px]:grid-cols-1 max-[900px]:gap-8">
          <h2 className="text-6xl font-medium leading-[0.95] tracking-[-0.045em] text-black/58 mob:text-4xl">О проекте</h2>
          <div className="max-w-[44rem] space-y-6 text-2xl leading-[1.35] text-black/85 mob:text-lg">
            <p>Это учебный проект, с которым я поступил в университет. Он показывает одну из моих первых попыток связать интерфейс, музыку и образовательный контекст в цельный пользовательский сценарий.</p>
            <p className="text-black/46">Работа не идеальна, и здесь опубликован только её фрагмент. Я сохраняю её в архиве как честную точку отсчёта — дальше описание и структуру кейса ещё предстоит дополнить.</p>
          </div>
        </section>
      </Container>
    </>
  )
}
