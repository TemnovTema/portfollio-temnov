'use client'

import {useState} from 'react'
import {useSearchParams} from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {ArrowUpRight, Filter, Folder, LayoutGrid, List, Search, X} from 'lucide-react'
import {ITEMS, type SocialsItem} from '@/app/archive/storage'
import intros from './caseIntros.json'
import ProjectGrid from './ProjectGrid'
import styles from './Archive.module.css'

// The first case supplies the cover; previews and feeds retain archive order.
const folders = [
  {id: 'product', name: 'Продукт', cases: [2, 1, 3, 4]},
  {id: 'webcoding', name: 'Webcoding', cases: [8, 7, 9, 10, 14, 16]},
  {id: 'branding', name: 'Брендинг', cases: [13, 12, 16]},
  {id: 'experiments', name: 'Эксперименты', cases: [10, 6, 11]},
  {id: 'video', name: 'Генерация видео', cases: [15]},
  {id: 'other', name: 'Другое', cases: [11, 14]},
].map(folder => ({
  ...folder,
  cover: folder.id === 'video' ? '/folder-back.png' : ITEMS.find(item => item.slug === 'case-' + folder.cases[0])?.image,
  items: ITEMS.filter(item => folder.cases.some(id => item.slug === 'case-' + id)),
}))

const views = [
  {id: 'grid', label: 'Лента', Icon: LayoutGrid},
  {id: 'folders', label: 'Папки', Icon: Folder},
  {id: 'list', label: 'Список', Icon: List},
]

function tags(item: SocialsItem) {
  return intros[item.slug as keyof typeof intros]?.tags ?? []
}

function FolderCard({name, items, cover, open}: {name: string; items: SocialsItem[]; cover?: string; open: () => void}) {
  const count = items.length
  return <button className={styles.folder} onClick={open}>
    <span className={styles.back}>
      {cover && <Image src={cover} alt="" fill sizes="(min-width:1024px) 33vw, 100vw"
        className={cover === '/folder-back.png' ? 'object-fill' : 'object-cover'}/>}
    </span>
    <span className={styles.previews} aria-hidden>
      {items.slice(0, 4).map(item => (
        <span key={item.slug}>
          {item.image && <Image src={item.image} alt="" fill sizes="(min-width:1024px) 22vw, 65vw" className={`object-cover ${item.slug === 'case-16' ? 'object-right' : ''}`}/>}
          {item.video && <video src={item.video} muted playsInline preload="metadata" className="size-full object-cover"/>}
        </span>
      ))}
    </span>
    <span className={styles.glass}/>
    <span className={styles.caption}>
      <span>{name}<small>{count} {count === 1 ? 'проект' : count < 5 ? 'проекта' : 'проектов'}</small></span>
      <ArrowUpRight aria-hidden/>
    </span>
  </button>
}

export default function Archive() {
  const params = useSearchParams()
  const view = views.find(v => v.id === params.get('view'))?.id ?? 'folders'
  const folder = folders.find(f => f.id === params.get('folder'))
  const [panel, setPanel] = useState<'filter' | 'search' | null>(null)
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const results = (folder?.items ?? ITEMS).filter(item =>
    [item.title, ...tags(item)].some(t => t?.toLowerCase().includes(term)))

  function select(next: string, category?: string) {
    const url = new URL(window.location.href)
    url.searchParams.set('view', next)
    if (category) url.searchParams.set('folder', category)
    else url.searchParams.delete('folder')
    window.history.pushState(null, '', url)
    setPanel(null)
    setQuery('')
    window.scrollTo({top: 0, behavior: 'instant'})
  }

  return <>
    <div className={styles.controls} onKeyDown={e => {
      if (e.key === 'Escape') { setPanel(null); setQuery('') }
    }} onBlur={e => {
      if (panel === 'filter' && !e.currentTarget.contains(e.relatedTarget)) setPanel(null)
    }}>
      <div className={styles.toolbar} role="group" aria-label="Управление архивом">
        {views.map(({id, label, Icon}) => (
          <button key={id} aria-label={label} aria-pressed={view === id}
            onClick={() => select(id, id === 'folders' ? undefined : folder?.id)}>
            <Icon/>
          </button>
        ))}
        <span/>
        <button aria-label="Фильтр" aria-expanded={panel === 'filter'} onClick={() => {
          setQuery('')
          setPanel(panel === 'filter' ? null : 'filter')
        }}><Filter/></button>
        <button aria-label="Поиск" aria-expanded={panel === 'search'} onClick={() => {
          setQuery('')
          setPanel(panel === 'search' ? null : 'search')
        }}><Search/></button>
      </div>
      {panel === 'filter' && <div className={styles.filters}>
        <button onClick={() => select('grid')}>Все проекты</button>
        {folders.map(f => <button key={f.id} onClick={() => select(view === 'list' ? view : 'grid', f.id)}>{f.name}</button>)}
      </div>}
      {folder && <button className={styles.chip} onClick={() => select(view)}>{folder.name} <X size={16}/></button>}
      {panel === 'search' && <input autoFocus type="search" aria-label="Поиск по названию или тегу"
        placeholder="Название или тег" value={query} onChange={e => setQuery(e.target.value)}/>}
    </div>
    {!results.length ? <p className="text-center text-white">Проекты не найдены</p>
      : view === 'folders' && !term ? (
        <section aria-label="Папки проектов" className="grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-3">
          {folders.map(f => <FolderCard key={f.id} {...f} open={() => select('grid', f.id)}/>)}
        </section>
      ) : view === 'list' ? (
        <section aria-label="Список проектов" className="grid gap-gutter">
          {results.map(item => <Link key={item.slug} href={item.link ?? '/archive/' + item.slug}
            className="flex items-center gap-4 rounded-3xl bg-[#fafaf7] p-4 hover:bg-white">
            <span className="grow text-xl">{item.title}</span>
            <span className="hidden font-mono text-sm sm:block">{tags(item)[0]}</span>
            <ArrowUpRight className="shrink-0"/>
          </Link>)}
        </section>
      ) : <ProjectGrid items={results}/>}
  </>
}
