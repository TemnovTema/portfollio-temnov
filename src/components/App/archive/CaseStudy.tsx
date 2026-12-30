import {ArrowUp, ArrowUpRight} from 'lucide-react'
import Image from 'next/image'
import {ITEMS} from '@/app/archive/storage'
import intros from './caseIntros.json'
import styles from './CaseStudy.module.css'

type Visual = {src: string; alt: string; caption?: string}
type Chapter = {
  id: string
  label: string
  title?: string
  text?: string
  images?: readonly Visual[]
  slots?: string[]
  content?: React.ReactNode
}
type CaseProps = {
  slug: keyof typeof intros
  description?: string
} & (
  | {parts: {name: string; chapters: Chapter[]}[]; sections?: never}
  | {sections: Chapter[]; parts?: never}
)

const number = (index: number) => String(index + 1).padStart(2, '0')

function Gallery({images}: {images: readonly Visual[]}) {
  return (
    <div className={styles.gallery}>
      {images.map(image => (
        <figure key={image.src}>
          <a href={image.src} target="_blank" rel="noopener noreferrer">
            <Image src={image.src} alt={image.alt} width={1600} height={1000} sizes="(max-width: 850px) 100vw, 55vw" />
          </a>
          {image.caption && <figcaption>{image.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}

export default function CaseStudy({slug, description, parts, sections}: CaseProps) {
  const project = ITEMS.find(item => item.slug === slug)
  if (!project) throw new Error('Unknown project: ' + slug)
  const {links, tags} = intros[slug]
  const groups = parts ?? [{name: '', chapters: sections}]
  const chapters = groups.flatMap(group => group.chapters)
  const tempo = slug === 'case-2'

  return (
    <main className={parts ? styles.study : styles.mini}>
      <header className={styles.row}>
        <div className={styles.intro}>
          <div>
            <h1 className={tempo ? undefined : styles.title}>{project.title}</h1>
            <p>{description ?? project.content[0]}</p>
          </div>
          <ul className={styles.tags} aria-label="Теги проекта">
            {tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
          <div className={styles.links}>
            {links.map(([name, url]) => (
              <a key={url} href={url === '#case-content' ? '#' + chapters[0].id : url}
                target={url.startsWith('https:') ? '_blank' : undefined} rel="noopener noreferrer">
                {name}<ArrowUpRight size={36} aria-hidden/>
              </a>
            ))}
            {tempo && <button type="button" disabled>Продуктовый документ (PRD)<ArrowUpRight size={36} aria-hidden/></button>}
          </div>
        </div>
        <figure className={styles.cover}>
          {project.demo ? (
            <video {...project.demo} autoPlay muted loop playsInline className={styles.demo}
              aria-label={`Демонстрация лендинга: ${project.title}`} />
          ) : project.image && (tempo ? ['Баланс задач и отдыха в одном приложении', 'Экран планировщика Темпо'] : ['']).map(alt => (
            <div key={alt}>
              <Image src={project.caseImage ?? project.image!} className={project.caseImage ? styles.fullBleed : undefined}
                alt={alt} width={2143} height={1270} sizes="(max-width: 850px) 100vw, 67vw" preload />
            </div>
          ))}
          {project.video && <video src={project.video} autoPlay muted loop playsInline controls />}
        </figure>
      </header>
      <div className={styles.row} id="contents">
        <nav aria-label="Содержание кейса">
          <h2>Содержание</h2>
          {groups.map(group => (
            <div key={group.name}>
              {group.name && <h3>{group.name}</h3>}
              {group.chapters.map(chapter => (
                <a key={chapter.id} href={'#' + chapter.id}>
                  <span>{number(chapters.indexOf(chapter))}</span>{chapter.label}
                </a>
              ))}
            </div>
          ))}
        </nav>
      </div>
      <article id="case-content" className={styles.body}>
        {chapters.map(({id, label, title, text, slots, images, content}, index) => (
          <section key={id} id={id} className={styles.row}>
            <div className={styles.copy}>
              <a href="#contents" aria-label={label + ' — к содержанию'}>{number(index)} / {title ? label : 'К содержанию'}<ArrowUp size={18}/></a>
              <h2>{title ?? label}</h2>
              {text && <p>{text}</p>}
              {tempo && id === 'web' && <div className={styles.links}><a href={links[1][1]} target="_blank" rel="noopener noreferrer">Открыть прототип<ArrowUpRight aria-hidden/></a></div>}
            </div>
            {slots?.map(slot => <figure key={slot} className={styles.slot}><figcaption>{slot}</figcaption></figure>)}
            {images && <Gallery images={images}/>}
            {content}
          </section>
        ))}
      </article>
    </main>
  )
}
