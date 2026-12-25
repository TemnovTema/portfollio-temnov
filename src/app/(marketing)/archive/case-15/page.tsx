import CaseStudy from '~~/archive/CaseStudy'

export const metadata = {
  title: 'Homo Artificialis',
  description: 'Короткометражный научно-фантастический фильм о взаимоотношениях творения и Создателя, рассказанный от лица искусственного интеллекта.',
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
    id: 'locations',
    label: 'Локации',
    text: 'Через библейские аллюзии и образы далёкого будущего автор обращается к темам веры, сомнения и молчания Бога.',
    images: [
      {src: '/cases/homo-artificialis/canyon.jpg', alt: 'Путник и вездеход среди скалистых каньонов'},
      {src: '/cases/homo-artificialis/monuments.jpg', alt: 'Гигантские статуи и город над пустыней'},
    ],
  },
  {
    id: 'creation',
    label: 'О создании',
    text: 'Символичен и сам способ создания фильма. Искусственный интеллект становится посредником между автором и его Создателем.',
    images: [{src: '/cases/homo-artificialis/memories.jpg', alt: 'Роботы и люди в саду, на сцене и в оранжерее'}],
  },
]

export default function FilmPage() {
  return <CaseStudy slug="case-15" sections={sections}/>
}
