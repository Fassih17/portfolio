import { AnimatePresence, m } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { nav, site } from '../content/site'

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  useEffect(() => {
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    els.forEach((el) => io.observe(el))
    const onScroll = () => {
      if (window.scrollY < 200) setActive(null)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [ids])
  return active
}

const ids = nav.map((n) => n.id).concat('signverse')

export function Nav() {
  const rawActive = useActiveSection(ids)
  // The SignVerse case study is part of Projects
  const active = rawActive === 'signverse' ? 'projects' : rawActive
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const menuBtn = useRef<HTMLButtonElement>(null)
  const firstLink = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    firstLink.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        menuBtn.current?.focus()
      }
    }
    const onResize = () => window.innerWidth >= 768 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-blue focus:px-4 focus:py-2 focus:text-base"
      >
        Skip to content
      </a>
      <div
        className={`transition-[background-color,border-color,padding] duration-300 ${
          scrolled || open ? 'glass border-b border-line/80 py-3' : 'border-b border-transparent py-5'
        }`}
      >
        <nav aria-label="Main" className="container-x flex items-center justify-between gap-6">
          <a href="#top" className="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight" onClick={() => setOpen(false)}>
            <span aria-hidden className="grid size-8 place-items-center rounded-lg accent-gradient text-sm font-bold text-white shadow-[0_0_24px_-6px_var(--color-blue)]">
              FS
            </span>
            {site.name}
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <li key={item.id} className="relative">
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={`relative block rounded-full px-3.5 py-2 text-[0.94rem] transition-colors ${
                    active === item.id ? 'text-text' : 'text-muted hover:text-text'
                  }`}
                >
                  {active === item.id && (
                    <m.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-line-strong bg-raised"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            ref={menuBtn}
            type="button"
            className="relative grid size-11 place-items-center rounded-xl border border-line-strong bg-surface md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
          >
            <span aria-hidden className="relative block h-3 w-5">
              <span className={`absolute left-0 block h-0.5 w-5 rounded bg-text transition-transform duration-300 ${open ? 'top-[5px] rotate-45' : 'top-0'}`} />
              <span className={`absolute left-0 block h-0.5 w-5 rounded bg-text transition-transform duration-300 ${open ? 'top-[5px] -rotate-45' : 'top-[10px]'}`} />
            </span>
          </button>
        </nav>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            className="fixed inset-x-0 bottom-0 top-[69px] border-t border-line bg-base/[0.98] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <m.ul
              className="container-x flex flex-col pt-6"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.04 } } }}
            >
              {nav.map((item, i) => (
                <m.li key={item.id} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}>
                  <a
                    ref={i === 0 ? firstLink : undefined}
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between border-b border-line/70 py-4 font-display text-2xl font-medium ${
                      active === item.id ? 'text-text' : 'text-text/80'
                    }`}
                  >
                    {item.label}
                    {active === item.id && <span className="size-2 rounded-full accent-gradient" aria-hidden />}
                  </a>
                </m.li>
              ))}
              <m.li variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }} className="pt-8">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex h-12 items-center justify-center rounded-xl accent-gradient font-medium text-white"
                >
                  Email me
                </a>
              </m.li>
            </m.ul>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
