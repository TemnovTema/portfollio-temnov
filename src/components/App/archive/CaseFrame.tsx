'use client'

import Image from 'next/image'
import {usePathname} from 'next/navigation'
import {ITEMS} from '@/app/archive/storage'
import styles from './CaseFrame.module.css'
import intros from './caseIntros.json'

export default function CaseFrame({children}: {children: React.ReactNode}) {
  const pathname = usePathname()
  const project = ITEMS.find(item => item.link === pathname)
  if (!project) return children

  const intro = intros[project.slug as keyof typeof intros]
  return <div className={styles.page}>
    <header className={styles.intro}>
      <section className={styles.summary}>
        <div><h1>{project.title}</h1><p>{project.slug === 'case-2' ? 'Баланс задач и отдыха в одном приложении.' : project.content[0]}</p></div>
        {intro.facts.length > 0 && <dl>{intro.facts.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>}
      </section>
    <figure className={styles.cover}>
      {project.image && <Image src={project.image} alt="" fill sizes="calc(100vw - 40px)" priority className="object-cover" />}
      {project.video && <video src={project.video} autoPlay muted loop playsInline className="size-full object-cover" />}
    </figure>
      <nav className={styles.materials} aria-label="Материалы проекта">{intro.links.map(([label,url]) => <a key={url} href={url}>{label} ↗</a>)}</nav>
      <ul className={styles.tags}>{intro.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
    </header>
    <div id="case-content" className={styles.content}>{children}</div>
  </div>
}
