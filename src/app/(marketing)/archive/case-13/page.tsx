import CaseStudy from '~~/archive/CaseStudy'

export const metadata = {
  title: 'KODO — брендинг',
  description: 'Айдентика KODO: логотип, графическая система, печатные носители, наружная реклама, мерч и социальные сети.',
}

const BRAND_ASSETS = [
  {src: '/cases/kodo-brand/logo.jpg', caption: 'Логотип', alt: 'Белый геометрический логотип KODO на тёмном фоне'},
  {src: '/cases/kodo-brand/stationery.jpg', caption: 'Система носителей', alt: 'Печатная продукция KODO: книги, карточки, буклеты, бейдж и фирменная лента'},
  {src: '/cases/kodo-brand/stationery-2.jpg', caption: 'Ежедневник', alt: 'Фирменный ежедневник KODO с цветной модульной графикой'},
  {src: '/cases/kodo-brand/banner.jpg', caption: 'Городской баннер', alt: 'Рекламный баннер KODO в городской зелёной среде'},
  {src: '/cases/kodo-brand/billboard.jpg', caption: 'Билборд', alt: 'Наружная реклама KODO с модульной цветной графикой'},
  {src: '/cases/kodo-brand/posters.jpg', caption: 'Уличные постеры', alt: 'Серия цветных постеров KODO на городской поверхности'},
  {src: '/cases/kodo-brand/merch.jpg', caption: 'Мерч', alt: 'Футболка и кепка KODO с цифровой пиксельной графикой'},
  {src: '/cases/kodo-brand/merch-2.jpg', caption: 'Шоппер', alt: 'Чёрный шоппер KODO с цветной модульной графикой'},
  {src: '/cases/kodo-brand/social-media.jpg', caption: 'Социальные сети', alt: 'Оформление профиля и публикаций KODO в социальных сетях'},
  {src: '/cases/kodo-brand/poster.png', caption: 'Имиджевый постер', alt: 'Имиджевый плакат KODO с фигурой самурая и крупным логотипом'},
] as const

const CONTENT_COVERS = [
  {src: '/cases/kodo-brand/cover-1.jpg', alt: 'Обложка контента KODO с фигурой в маске'},
  {src: '/cases/kodo-brand/cover-2.jpg', alt: 'Обложка контента KODO о сильном промпте'},
  {src: '/cases/kodo-brand/cover-4.jpg', alt: 'Обложка контента KODO с кибернетической фигурой'},
] as const

const sections = [
  {id: 'identity', label: 'Система бренда', text: 'Геометрический логотип и модульная графика напоминают фрагменты кода. Система масштабируется от печатных носителей до наружной рекламы.', images: BRAND_ASSETS.slice(0, 3)},
  {id: 'outdoor', label: 'Наружная реклама', images: BRAND_ASSETS.slice(3, 6)},
  {id: 'merch', label: 'Мерч', images: BRAND_ASSETS.slice(6, 8)},
  {id: 'social', label: 'Социальные сети и постер', images: BRAND_ASSETS.slice(8)},
  {id: 'covers', label: 'Обложки публикаций', text: 'Модульная графика связывает материалы в серию, а персонажи помогают различать темы. Тот же визуальный язык используется на сайте KODO.', images: CONTENT_COVERS},
]

export default function ProjectPage() {
  return <CaseStudy slug="case-13" sections={sections}/>
}
