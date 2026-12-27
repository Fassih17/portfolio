import { m, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { mashvira, mashviraArchitecture, moreProjects, projects, withBase, type Project } from '../content/site'
import { ArrowUpRight } from './Icons'
import { Media, Reveal, Section } from './ui'

function Tech({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {items.map((t) => (
        <li key={t} className="rounded-md bg-raised px-2 py-0.5 text-[0.82rem] text-text/80">
          {t}
        </li>
      ))}
    </ul>
  )
}

function Status({ children, tone = 'muted' }: { children: string; tone?: 'ok' | 'muted' | 'blue' }) {
  const t = {
    ok: 'border-ok/30 text-ok',
    blue: 'border-blue/35 text-blue',
    muted: 'border-line-strong text-muted',
  }[tone]
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.8rem] ${t}`}>{children}</span>
}

/** `wide` lays the card out horizontally, used when a project sits on its own row. */
function ProjectCard({ p, index, wide = false }: { p: Project; index: number; wide?: boolean }) {
  return (
    <Reveal delay={index * 0.06}>
      <m.article
        whileHover={{ y: -4 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`group flex h-full overflow-hidden rounded-2xl border border-line bg-surface/60 transition-colors hover:border-line-strong ${
          wide ? 'flex-col lg:flex-row' : 'flex-col'
        }`}
      >
        {p.cover.src && (
          <div className={`overflow-hidden border-line ${wide ? 'border-b lg:w-[52%] lg:shrink-0 lg:border-b-0 lg:border-r' : 'border-b'}`}>
            <Media
              asset={p.cover}
              rounded="rounded-none"
              className={`!border-0 transition-transform duration-700 ease-out group-hover:scale-[1.02] ${wide ? 'lg:h-full' : ''}`}
            />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-muted">{p.category}</p>
            <Status tone="ok">{p.status}</Status>
          </div>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight">{p.title}</h3>
          <p className="mt-1 text-sm text-text/70">{p.role}</p>
          <p className="mt-4 flex-1 text-[0.98rem] text-muted">{p.summary}</p>
          {p.note && <p className="mt-3 text-sm italic text-muted/80">{p.note}</p>}
          <div className="mt-5">
            <Tech items={p.tech} />
          </div>
          {p.links.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-4">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-blue hover:underline">
                  {l.label}
                  <ArrowUpRight />
                </a>
              ))}
            </div>
          )}
        </div>
      </m.article>
    </Reveal>
  )
}

export function Projects() {
  const single = projects.length === 1
  return (
    <Section id="projects" title="Projects" lead="A full legal case management platform and a live client website, each built end to end.">
      <Reveal>
        <a
          href="#mashvira"
          className="group relative block overflow-hidden rounded-3xl border border-line-strong bg-surface transition-colors hover:border-blue/50"
        >
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full opacity-50 blur-3xl transition-opacity duration-500 group-hover:opacity-80"
            style={{ background: 'radial-gradient(closest-side, rgb(91 140 255 / 0.35), rgb(142 114 255 / 0.2), transparent)' }}
          />
          <div className="relative p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-sm text-muted">{mashvira.category}</p>
              <Status tone="blue">{mashvira.status}</Status>
            </div>
            <h3 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">{mashvira.title}</h3>
            <p className="mt-3 max-w-[48ch] text-lg text-text/80">{mashvira.tagline}</p>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-5">
              <Tech items={mashvira.tech} />
              <span className="inline-flex h-11 items-center gap-2 rounded-xl border border-line-strong bg-base/60 px-4 text-sm font-medium transition-colors group-hover:border-blue/60">
                Watch the case study
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden className="transition-transform group-hover:translate-y-0.5">
                  <path d="M12 5v14m0 0-5-5m5 5 5-5" />
                </svg>
              </span>
            </div>
          </div>
          <div className="relative px-6 sm:px-8">
            <div className="overflow-hidden rounded-t-xl border border-b-0 border-line-strong shadow-[0_-10px_60px_-20px_rgb(91_140_255/0.35)]">
              <img
                src={withBase(mashvira.cover.src!)}
                alt={mashvira.cover.alt}
                loading="lazy"
                decoding="async"
                style={{ aspectRatio: mashvira.cover.ratio }}
                className="w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
            </div>
          </div>
        </a>
      </Reveal>

      <div className={`mt-6 grid gap-6 ${single ? '' : 'md:grid-cols-2'}`}>
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} p={p} index={i} />
        ))}
      </div>

      {moreProjects.length > 0 && (
        <>
          <h3 className="mt-16 text-xl font-semibold">More projects</h3>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {moreProjects.map((p, i) => (
              <ProjectCard key={p.slug} p={p} index={i} />
            ))}
          </div>
        </>
      )}
    </Section>
  )
}

/* ───────────── Mashvira case study ───────────── */

const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`

/**
 * Demo video. Loads only when scrolled near, plays muted while on screen,
 * pauses off screen, and never autoplays for people who ask for reduced motion.
 * Chapter buttons seek the video and show which part is playing.
 */
function DemoVideo() {
  const v = mashvira.video
  const ref = useRef<HTMLVideoElement>(null)
  const reduce = useReducedMotion()
  const [near, setNear] = useState(false)
  const [time, setTime] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true)
          if (!reduce && e.intersectionRatio > 0.35) el.play().catch(() => {})
        } else {
          el.pause()
        }
      },
      { threshold: [0, 0.35], rootMargin: '200px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [reduce])

  const chapters = mashvira.chapters
  const current = chapters.reduce((acc, c, i) => (time >= c.t - 0.05 ? i : acc), 0)

  const seek = (t: number) => {
    const el = ref.current
    if (!el) return
    setNear(true)
    el.currentTime = t
    setTime(t)
    el.play().catch(() => {})
  }

  return (
    <div>
      <div className="relative">
        <div aria-hidden className="absolute -inset-x-6 -inset-y-8 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgb(91_140_255/0.18),transparent)] blur-2xl" />
        <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface shadow-[0_40px_120px_-40px_rgb(0_0_0/0.9)] ring-1 ring-white/[0.03]">
          <video
            ref={ref}
            src={near ? withBase(v.src) : undefined}
            poster={withBase(v.poster)}
            preload="none"
            muted
            loop
            playsInline
            controls
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            style={{ aspectRatio: v.ratio }}
            className="block w-full bg-base"
            aria-label="Demo of Mashvira Law House: a client submits a case, an admin assigns a lawyer, the client pays and the case goes active"
          />
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <p className="text-sm text-muted lg:max-w-[30ch]">{v.caption}</p>
        <ol className="flex flex-wrap gap-2 lg:justify-end" aria-label="Jump to a part of the demo">
          {chapters.map((c, i) => (
            <li key={c.label}>
              <button
                type="button"
                onClick={() => seek(c.t)}
                aria-current={i === current ? 'true' : undefined}
                className={`inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-sm transition-colors ${
                  i === current ? 'border-blue/60 bg-blue/[0.12] text-text' : 'border-line-strong text-muted hover:border-blue/40 hover:text-text'
                }`}
              >
                <span className="tabular-nums text-[0.78rem] opacity-70">{fmt(c.t)}</span>
                {c.label}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

const toneCls = {
  blue: 'border-blue/40 bg-blue/[0.08]',
  neutral: 'border-line-strong bg-raised',
  violet: 'border-violet/40 bg-violet/[0.08]',
  cyan: 'border-[#46b8e0]/40 bg-[#46b8e0]/[0.07]',
} as const

const layerCols = ['grid-cols-1 sm:grid-cols-3', 'grid-cols-1', 'grid-cols-2 sm:grid-cols-4', 'grid-cols-2 sm:grid-cols-3']

function Down() {
  return (
    <div aria-hidden className="flex justify-center py-2 text-muted/70">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 4v15m0 0-5-5m5 5 5-5" />
      </svg>
    </div>
  )
}

function ArchitectureDiagram() {
  const a = mashviraArchitecture
  return (
    <figure className="rounded-2xl border border-line bg-surface/40 p-5 sm:p-7" aria-labelledby="mashvira-arch-title">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-[50ch]">
          <h3 id="mashvira-arch-title" className="text-2xl font-semibold">Architecture</h3>
          <p className="mt-2 text-muted">{a.intro}</p>
        </div>
        <a
          href={withBase(a.fullDiagram)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-line-strong px-3.5 text-sm font-medium text-text/90 transition-colors hover:border-blue/60 hover:text-text"
        >
          Full target design
          <ArrowUpRight />
        </a>
      </div>

      <div className="mt-7">
        {a.layers.map((layer, li) => (
          <div key={layer.name}>
            {li > 0 && <Down />}
            <section aria-label={layer.name}>
              <h4 className="mb-2.5 text-sm text-muted">{layer.name}</h4>
              <ul className={`grid gap-2 ${layerCols[li] ?? 'grid-cols-2'}`}>
                {layer.nodes.map((n) => (
                  <li
                    key={n.name}
                    className={`rounded-xl border px-3.5 py-2.5 ${n.planned ? 'border-dashed border-line-strong bg-transparent' : toneCls[layer.tone]}`}
                  >
                    <span className={`block text-[0.92rem] font-medium leading-snug ${n.planned ? 'text-text/70' : ''}`}>{n.name}</span>
                    {n.detail && <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">{n.detail}</span>}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ))}
      </div>

      <div className="mt-7 border-t border-line pt-5">
        <h4 className="text-sm text-muted">How data moves</h4>
        <ul className="mt-3 space-y-2.5">
          {a.flows.map((f) => (
            <li key={f} className="flex gap-3 text-[0.95rem] text-text/85">
              <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-violet/80" />
              <span className="max-w-[64ch]">{f}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[0.8rem] text-muted">Dashed boxes are planned and not built yet. The full diagram shows the complete target design.</p>
      </div>
    </figure>
  )
}

export function MashviraCaseStudy() {
  const s = mashvira
  return (
    <section id="mashvira" aria-labelledby="mashvira-title" className="relative overflow-hidden border-t border-line/70 py-20 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgb(91_140_255/0.12),transparent)]" />
      <div className="container-x">
        <Reveal>
          <p className="text-muted">Case study</p>
          <h2 id="mashvira-title" className="mt-3 text-5xl font-semibold tracking-[-0.035em] sm:text-7xl">
            {s.title}
          </h2>
          <p className="mt-5 max-w-[40ch] text-xl text-text/80 sm:text-2xl">{s.tagline}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Type', s.category],
              ['My role', s.role],
              ['Status', s.status],
              ['Stack', mashviraStack],
            ].map(([k, v]) => (
              <div key={k} className="bg-base p-5">
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="mt-1.5 text-[0.97rem] leading-snug text-text/90">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={0.05} className="mt-14">
          <DemoVideo />
        </Reveal>

        {/* Problem / approach */}
        <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-14">
          <Reveal>
            <h3 className="text-2xl font-semibold">The problem</h3>
            <p className="mt-4 max-w-[58ch] text-muted">{s.problem}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="text-2xl font-semibold">The approach</h3>
            <p className="mt-4 max-w-[58ch] text-muted">{s.solution}</p>
          </Reveal>
        </div>

        {/* Three portals */}
        <div className="mt-20">
          <Reveal>
            <h3 className="text-2xl font-semibold">Three portals, one case</h3>
            <p className="mt-3 max-w-[56ch] text-muted">Each role signs in to its own workspace and sees only what it needs.</p>
          </Reveal>
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
            {s.portals.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.05} className="bg-base">
                <div className="h-full p-6 sm:p-7">
                  <h4 className="font-display text-lg font-semibold">{p.name}</h4>
                  <ul className="mt-4 space-y-3">
                    {p.items.map((it) => (
                      <li key={it} className="flex gap-3 text-[0.96rem] text-muted">
                        <span aria-hidden className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-blue/70" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Case journey */}
        <div className="mt-20">
          <Reveal>
            <h3 className="text-2xl font-semibold">How a case moves</h3>
            <p className="mt-3 max-w-[56ch] text-muted">The same five stages appear on the client’s, admin’s and lawyer’s screens, so everyone knows where a case stands.</p>
          </Reveal>
          <Reveal delay={0.05}>
            <ol className="relative mt-10 grid gap-8 md:grid-cols-5 md:gap-4">
              <span aria-hidden className="absolute left-[13px] top-2 bottom-2 w-px bg-line-strong md:left-0 md:right-[calc(20%-13px)] md:top-[13px] md:bottom-auto md:h-px md:w-auto" />
              {s.journey.map((j, i) => (
                <li key={j.name} className="relative flex gap-4 md:flex-col md:gap-0">
                  <span
                    className="relative z-10 grid size-[27px] shrink-0 place-items-center rounded-full border border-blue/50 bg-base text-xs tabular-nums text-blue"
                  >
                    {i + 1}
                  </span>
                  <div className="md:mt-4 md:pr-3">
                    <h4 className="font-display text-lg font-semibold">{j.name}</h4>
                    <p className="mt-1.5 text-[0.93rem] text-muted">{j.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        {/* Architecture */}
        <Reveal className="mt-20 block">
          <ArchitectureDiagram />
        </Reveal>

        {/* Design decisions */}
        <div className="mt-20">
          <Reveal>
            <h3 className="text-2xl font-semibold">Design decisions</h3>
            <p className="mt-3 max-w-[56ch] text-muted">Built around trust: who handles a case, what it costs, and what happens next.</p>
          </Reveal>
          <div className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {s.decisions.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05} className="bg-base">
                <div className="h-full p-6 sm:p-7">
                  <h4 className="font-display text-lg font-semibold">{d.title}</h4>
                  <p className="mt-2 text-[0.97rem] text-muted">{d.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* What's next */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h3 className="text-2xl font-semibold">What’s next</h3>
            <p className="mt-4 max-w-sm text-muted">The work planned for the next phase.</p>
          </Reveal>
          <Reveal delay={0.05} className="lg:col-span-8">
            <ol className="space-y-4">
              {s.next.map((n, i) => (
                <li key={n} className="flex gap-4">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full border border-line-strong text-sm tabular-nums text-muted">{i + 1}</span>
                  <span className="pt-0.5 text-text/85">{n}</span>
                </li>
              ))}
            </ol>
            {s.links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-4">
                {s.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-blue hover:underline">
                    {l.label}
                    <ArrowUpRight />
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}

const mashviraStack = 'Built: React, Express.js, MySQL. Planned: FastAPI, spaCy, scikit-learn, LangChain, Solidity'
