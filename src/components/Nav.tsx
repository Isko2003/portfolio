import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
const ids = ['home','about','experience','skills','projects','contact']
export default function Nav() {
  const [open, setOpen] = useState(false), [active, setActive] = useState('home')
  useEffect(() => {
    const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50%' })
    ids.forEach(i => { const el = document.getElementById(i); if (el) o.observe(el) })
    return () => o.disconnect()
  }, [])
  return <header className="fixed inset-x-0 top-0 z-10 border-b border-line bg-bg/95">
    <nav aria-label="Main" className="wrap flex min-h-16 flex-wrap items-center justify-between">
      <a href="#home" className="font-display text-2xl font-bold">ISKO</a>
      <button className="p-3 md:hidden" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
      <ul className={`${open ? 'flex' : 'hidden'} w-full flex-col md:flex md:w-auto md:flex-row md:gap-6`}>
        {ids.map(i => <li key={i}><a href={`#${i}`} onClick={() => setOpen(false)} aria-current={active === i || undefined} className="block py-3 capitalize text-mute hover:text-ink aria-[current]:text-acid">{i}</a></li>)}
      </ul>
    </nav>
  </header>
}
