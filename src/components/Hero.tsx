import { m, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { site } from '../content/site'
import { CvButton, SocialLinks } from './shared'

const ease = [0.22, 1, 0.36, 1] as const

function HeadlineReveal({ text }: { text: string }) {
  const words = text.split(' ')
  return (
    <m.h1
      id="hero-title"
      className="max-w-[18ch] text-[2.5rem] font-semibold leading-[1.03] tracking-[-0.04em] sm:text-6xl lg:text-[4.1rem]"
     
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.045, delayChildren: 0.15 } } }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <m.span
            className="inline-block"
            variants={{ hidden: { y: '105%' }, show: { y: 0, transition: { duration: 0.7, ease } } }}
          >
            {w}
            {i < words.length - 1 ? ' ' : ''}
          </m.span>
        </span>
      ))}
    </m.h1>
  )
}

const transcript = 'Hi! Could you tell me which platform the train leaves from?'

/** Phone wireframe that "transcribes" one line: a nod to speech-to-text in SignVerse. Illustrative, not a screenshot. */
function PhoneWire() {
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? transcript.length : 0)
  useEffect(() => {
    if (reduce) return
    let i = 0
    let t: number
    const start = window.setTimeout(function tick() {
      i += 1
      setN(i)
      if (i < transcript.length) t = window.setTimeout(tick, 38)
    }, 1400)
    return () => {
      clearTimeout(start)
      clearTimeout(t)
    }
  }, [reduce])

  return (
    <div className="relative w-[40%] min-w-[140px] max-w-[190px] rounded-[2rem] border border-line-strong bg-base p-2 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.8),0_0_0_1px_rgb(255_255_255/0.03)_inset]">
      <div className="flex aspect-[9/18.5] flex-col rounded-[1.55rem] bg-surface p-3">
        <div className="mx-auto mb-3 h-1.5 w-12 rounded-full bg-line-strong" />
        <div className="mb-3 flex items-center gap-2">
          <span className="size-6 rounded-full accent-gradient opacity-90" />
          <span className="h-2 w-16 rounded bg-line-strong" />
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2">
          <div className="h-6 w-3/4 rounded-xl rounded-bl-sm bg-raised" />
          <div className="ml-auto h-6 w-1/2 rounded-xl rounded-br-sm bg-blue/25" />
          <div className="min-h-[4.5rem] rounded-xl rounded-bl-sm border border-line-strong bg-raised p-2.5 text-[0.7rem] leading-snug text-text/90">
            {transcript.slice(0, n)}
            {n < transcript.length && <span className="caret ml-px inline-block h-3 w-[2px] translate-y-0.5 bg-blue" />}
          </div>
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="h-8 flex-1 rounded-full border border-line-strong" />
          <span className="relative grid size-9 place-items-center rounded-full accent-gradient">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <rect x="9" y="3" width="6" height="11" rx="3" />
              <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  )
}

function BrowserCode() {
  const lines: [string, string][][] = [
    [['k', 'const'], ['p', ' add = (msg) =>']],
    [['p', '  setMessages((all) => [...all, msg])']],
    [['p', '']],
    [['k', 'useEffect'], ['p', '(() => {']],
    [['p', '  socket.'], ['k', 'on'], ['p', '('], ['s', "'message'"], ['p', ', add)']],
    [['p', '  '], ['k', 'return'], ['p', ' () =>']],
    [['p', '    socket.'], ['k', 'off'], ['p', '('], ['s', "'message'"], ['p', ', add)']],
    [['p', '}, [])']],
  ]
  const color = { k: 'text-violet', s: 'text-blue', p: 'text-text/75' } as Record<string, string>
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-line-strong bg-surface/90 shadow-[0_40px_100px_-30px_rgb(0_0_0/0.9)]">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
          <span className="size-2.5 rounded-full bg-line-strong" />
        </div>
        <span className="rounded-md bg-base/70 px-2.5 py-1 text-xs text-muted">ChatWindow.jsx</span>
      </div>
      <pre className="overflow-hidden px-4 py-4 text-[0.72rem] leading-6 sm:text-[0.78rem]">
        <code className="font-[ui-monospace,SFMono-Regular,Menlo,monospace]">
          {lines.map((l, i) => (
            <div key={i} className="whitespace-pre">
              <span className="mr-4 inline-block w-4 select-none text-right text-muted/40">{i + 1}</span>
              {l.map(([c, t], j) => (
                <span key={j} className={color[c]}>
                  {t}
                </span>
              ))}
            </div>
          ))}
        </code>
      </pre>
      <div className="grid grid-cols-[1fr_2fr] gap-2 border-t border-line px-4 py-4" aria-hidden>
        <span className="h-24 rounded-lg bg-raised" />
        <span className="flex flex-col gap-2">
          <span className="h-3 w-3/5 rounded bg-raised" />
          <span className="h-3 w-2/5 rounded bg-raised" />
          <span className="mt-auto h-8 w-1/2 rounded-md bg-blue/20" />
        </span>
      </div>
    </div>
  )
}

function Composition() {
  return (
    <m.div
      aria-hidden
      className="relative mx-auto w-full max-w-[540px] pb-[46%] sm:pb-[38%] lg:mx-0"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.45, ease }}
    >
      <div className="absolute -inset-6 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(91_140_255/0.22),transparent)] blur-2xl" />
      <div className="w-[92%]">
        <BrowserCode />
      </div>
      <div className="absolute right-0 top-[38%] flex w-full justify-end sm:top-[34%]">
        <PhoneWire />
      </div>
    </m.div>
  )
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pb-16 pt-32 sm:pt-40 lg:pb-24">
      <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10" />
      <div
        aria-hidden
        className="animate-drift pointer-events-none absolute -right-40 -top-40 -z-10 size-[42rem] rounded-full opacity-40 blur-3xl"
        style={{ background: 'radial-gradient(closest-side, rgb(142 114 255 / 0.35), rgb(91 140 255 / 0.12), transparent)' }}
      />

      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <m.div
            className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <p className="font-display text-lg font-medium text-text">
              {site.name}
              <span className="text-muted">, {site.role}</span>
            </p>
            {site.availability.show && (
              <p className="inline-flex items-center gap-2 rounded-full border border-ok/25 bg-ok/[0.07] px-3 py-1 text-sm text-text/90">
                <span className="animate-pulse-dot size-2 rounded-full bg-ok" aria-hidden />
                {site.availability.text}
              </p>
            )}
          </m.div>

          <HeadlineReveal text={site.headline} />

          <m.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease }}>
            <p className="mt-7 max-w-[34rem] text-lg text-muted">{site.intro}</p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                className="inline-flex h-12 items-center rounded-xl accent-gradient px-6 font-medium text-white shadow-[0_10px_40px_-12px_var(--color-blue)] transition-[transform,box-shadow] hover:-translate-y-0.5 hover:shadow-[0_14px_44px_-10px_var(--color-blue)]"
              >
                View my work
              </a>
              <CvButton />
              <a
                href="#contact"
                className="inline-flex h-12 items-center rounded-xl px-5 font-medium text-text/90 underline decoration-line-strong decoration-2 underline-offset-[6px] transition-colors hover:text-text hover:decoration-blue"
              >
                Let’s talk
              </a>
            </div>

            <SocialLinks className="mt-9" />
          </m.div>
        </div>

        <Composition />
      </div>

      <m.dl
        className="container-x mt-16 grid gap-px overflow-hidden sm:mt-20 sm:grid-cols-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.9 }}
      >
        {site.now.map((f) => (
          <div key={f.label} className="border-t border-line py-5 sm:pr-6">
            <dt className="text-sm text-muted">{f.label}</dt>
            <dd className="mt-1 font-display text-lg font-medium leading-snug">{f.value}</dd>
          </div>
        ))}
      </m.dl>
    </section>
  )
}
