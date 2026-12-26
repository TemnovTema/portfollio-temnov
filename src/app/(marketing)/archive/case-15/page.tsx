import Image from 'next/image'
import CaseStudy from '~~/archive/CaseStudy'

export const metadata = {
  title: 'Homo Artificialis',
  description: 'Короткометражный научно-фантастический фильм о взаимоотношениях творения и Создателя, рассказанный от лица искусственного интеллекта.',
}

function Stills({frames}: {frames: [string, string][]}) {
  return (
    <div className="grid! grid-cols-1 min-[851px]:grid-cols-2 items-center gap-[10px]! bg-transparent! p-0!">
      {frames.map(([file, alt], index) => {
        const wide = frames.length === 3 && index === 0
        return (
          <Image key={file} src={`/cases/homo-artificialis/${file}.jpg`} alt={alt}
            width={2480} height={1750} sizes={`(max-width: 850px) 100vw, ${wide ? '67vw' : '33vw'}`}
            className={`h-auto w-full rounded-[10px] ${wide ? 'col-span-full' : ''}`} />
        )
      })}
    </div>
  )
}

const sections = [
  {
    id: 'film',
    label: 'Фильм',
    text: 'Спустя тысячелетия после исчезновения людей цивилизация машин наследует один из древнейших человеческих вопросов — существует ли ещё тот, кто нас создал?',
    content: (
      <iframe
        className="aspect-video w-full bg-black! p-0!"
        src="https://kinescope.io/embed/0L8mL7KamHWoioXeETpaM4"
        title="Homo Artificialis — фильм на Kinescope"
        allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
        allowFullScreen
      />
    ),
  },
  {
    id: 'eden',
    label: 'Адам и Ева',
    text: 'На чертеже проекта «Эдем» у Адама и Евы виден каждый шарнир. В саду взгляд притягивает другая деталь: у обоих вместо лица гладкая белая маска.',
    content: <Stills frames={[
      ['eden', 'Проект «Эдем»: чертёж Адама и Евы'],
      ['adam-eve', 'Адам и Ева среди деревьев'],
    ]}/>,
  },
  {
    id: 'john',
    label: 'Иоанн',
    text: 'В журнале связи Иоанна — 4 000 отправленных зондов и ни одного ответа. Андроид всё ещё в сети.',
    content: <Stills frames={[
      ['registry', 'Паспорт Иоанна в реестре андроидов'],
      ['john', 'Иоанн с металлическим нимбом перед камерой в пустыне'],
    ]}/>,
  },
  {
    id: 'unknown',
    label: 'Неизвестный',
    text: 'Из бортового журнала мы знаем, что исследователь изучает планету GJ 1002 b. В анкете указаны даже модели скафандра и ровера, но вместо имени — «Неизвестный».',
    content: <Stills frames={[
      ['logbook', 'Бортовой журнал с анкетой исследователя'],
      ['unknown', 'Неизвестный в скафандре с зеркальным визором'],
    ]}/>,
  },
  {
    id: 'locations',
    label: 'Локации',
    text: 'Через библейские аллюзии и образы далёкого будущего автор обращается к темам веры, сомнения и молчания Бога.',
    content: <Stills frames={[
      ['monuments', 'Гигантские статуи и город над пустыней'],
      ['memories', 'Роботы и люди в саду, на сцене и в оранжерее'],
      ['canyon', 'Путник и вездеход среди скалистых каньонов'],
    ]}/>,
  },
]

export default function FilmPage() {
  return <CaseStudy slug="case-15" sections={sections}/>
}
