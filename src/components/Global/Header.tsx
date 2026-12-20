import Link from 'next/link'
import {HEADER_DATA} from '@/lib/constants'

export default function Header() {
  return (
    <header className="site-frame-header sticky top-0 z-50 bg-[#d8d8d8] text-black">
      <nav aria-label="Основная навигация" className="mx-auto grid h-8 max-w-[42rem] grid-cols-3 items-center text-center font-mono text-sm lowercase">
        {HEADER_DATA.LINKS.map(link => <Link className="hover:underline" key={link.to} href={link.to}>{link.label}</Link>)}
      </nav>
    </header>
  )
}
